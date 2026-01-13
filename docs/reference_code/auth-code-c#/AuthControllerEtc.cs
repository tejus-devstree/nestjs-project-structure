// NOTES: this controller endpoint is called immediately after the Client has received a login token from Entra.
// The token is passed in the Authorization: Bearer {{AadToken}} of the HTTP request.
// This token is then extracted & validated (using a Microsoft library - eg. for Node.js ), extra claims are added (see HandleTokenValidated.txt) and then it is used to get information about the current user.
// The client then uses the information returned from this call to store information about user roles, username etc locally

/// <summary>
/// 
/// </summary>
/// <param name="serviceProvider"></param>
/// <param name="currentUserService"></param>
public sealed class AuthController(IServiceProvider serviceProvider, ICurrentUserService currentUserService) : ApiController(serviceProvider)
{
    /// <summary>
    /// Returns details of the currently logged in user.
    /// </summary>
    /// <returns>The currently logged in user, or null if not logged in.</returns>
    [HttpGet("CurrentUser", Name = "GetCurrentUser")]
    [ProducesResponseType(typeof(ICurrentUser), StatusCodes.Status200OK)]
    public ActionResult<ICurrentUser> GetCurrentUser()
    {
        if (Response.StatusCode == StatusCodes.Status401Unauthorized)
            return Unauthorized();

        var currUser = currentUserService.GetCurrentUser();

        return Ok(currUser);
    }
}


//NOTES: Extract from our service that is reponsible for getting information about the currently logged in user.

public sealed class HttpContextCurrentUserService : ICurrentUserService
{

...


    public ICurrentUser? GetCurrentUser()
    {
        var claimsUser = _httpContextAccessor.HttpContext?.User;

        if (claimsUser == null || claimsUser.Identity == null)
            return null;

        if (claimsUser.Identity.IsAuthenticated == false)
            return null;

        ThrowIfUserProviderStatusNotOk(claimsUser);

        var roles = claimsUser.Claims.Where(c => c.Type == ClaimTypes.Role).Select(c => Enum.Parse<UserRole>(c.Value)).ToArray();

        //Integration API Key User
        if (roles.Any(r => r == UserRole.IntegrationApi))
            return new CurrentUserImpl(Guid.Empty, null, "ApiIntegration", [UserRole.IntegrationApi], true);

        if (claimsUser.Claims.HasClaimValue(AzureAdB2CConstants.ClaimType_LocalUserId) == false)
            return null;

        //Standard User
        var providerUserId = claimsUser.GetObjectIdOrThrow();
        var localUserId = claimsUser.Claims.GetClaimValueOrThrow(AzureAdB2CConstants.ClaimType_LocalUserId);
        var name = claimsUser.Claims.GetClaimValueOrThrow(AzureAdB2CConstants.ClaimType_Name);

        return new CurrentUserImpl(new Guid(localUserId), providerUserId, name, roles);
    }

    #region Internals

    internal static void ThrowIfUserProviderStatusNotOk(ClaimsPrincipal claimsUser)
    {
        var claim = claimsUser.Claims.FirstOrDefault(c => c.Type == AzureAdB2CConstants.ClaimType_UserProviderStatus);

        if (claim == null)
            return;

        var status = Enum.Parse<UserProviderStatus>(claim.Value);

        if (status == UserProviderStatus.UserNotFound)
            throw new AuthenticationException("User is not registered");

        if (status == UserProviderStatus.UserPairedWithAnotherProvider)
            throw new AuthenticationException("User is already registered with another auth provider");
    }

    private class CurrentUserImpl : ICurrentUser
    {
        public CurrentUserImpl(Guid id, string? providerUserId, string name, IEnumerable<UserRole> roles)
        {
            Id = id;
            ProviderUserId = providerUserId;
            Name = name;
            Roles = roles.ToArray();
        }

        public Guid Id { get; }

        public string? ProviderUserId { get; }
        
        public string Name { get; }

        public UserRole[] Roles { get; }

        public bool IsActiveWithinApp { get; }
    }

    #endregion
	
	...
}