//Notes: This runs after the API has extracted and validated the IDP token from the incoming request.
// jwtClaimsHandlers list is a way of identifying and parsing the token based on type; eg. internal or external. See bottom of file for token handler code.
// GetUserByProviderUserId is a CQRS query handler - see GetUserByProviderUserId.txt for code extracts.
=====================================================================================================
	
	    private static readonly IJwtClaimsHandler[] jwtClaimsHandlers =
    [
        new AzureSSO.AzureIdentityProviderTokenClaimsHandler(),	//Attmepts to extract IDP token for internal users
        new AzureB2C.AzureB2CClaimsHandler()	//Falls back to this if above extraction fails - this is for external users
    ];
	
	public static async Task HandleTokenValidated(TokenValidatedContext context)
    {
        var identity = context.Principal?.Identity; //Since we are using AzureB2C only, the primary identity is the only identity

        try
        {
            if (identity != null)
            {
                var sender = context.HttpContext.RequestServices.GetRequiredService<ISender>();
                context.Principal = await AddRoleClaimsToIdentity(sender, context.Principal!);
            }
        }
        catch (Exception ae)
        {
            context.Fail(ae);
        }
    }

    internal static async Task<ClaimsPrincipal?> AddRoleClaimsToIdentity(ISender sender, ClaimsPrincipal principal)
    {
        //Get provider user ID
        var handler = jwtClaimsHandlers.FirstOrDefault(h => h.CanHandle(principal));

        if (handler == null)
            return null;

        var jwtResult = handler.Handle(principal);

        // Clone current identity
        var newPrincipal = principal.Clone();
        var newIdentity = (ClaimsIdentity)newPrincipal.Identity!;

        //Get/create user in DB
        var query = new GetUserByProviderUserId(handler.Provider, jwtResult!.ProviderUserId, jwtResult!.AltProviderUserId, jwtResult!.EmailAddress, jwtResult!.Name);
        var user = await sender.Send(query)!;

        newIdentity.AddClaim(new Claim(ClaimsConstants.IsActiveWithinApp, user.IsActiveWithinApp.ToString()));
        newIdentity.AddClaim(new Claim(AzureAdB2CConstants.ClaimType_UserProviderStatus, user.ProviderStatus.ToString("G")));

        if (user.Status == UserStatus.Disabled)
            return null;

        if (user.ProviderStatus != UserProviderStatus.Ok)
            return newPrincipal;

        //Add local user ID & claims to identity
        newIdentity.AddClaim(new Claim(AzureAdB2CConstants.ClaimType_LocalUserId, user.Id!.Value.ToString("D")));

        foreach (var role in user.Roles!)
        {
            newIdentity.AddClaim(new Claim(ClaimTypes.Role, role.ToString("G")));
        }

        return newPrincipal;
    }
	
	
	
//NOTES: Token handlers
========================================

	internal class AzureIdentityProviderTokenClaimsHandler : IJwtClaimsHandler
	{
    public UserAuthProvider Provider => UserAuthProvider.AzureEntraSSO;

    public bool CanHandle(ClaimsPrincipal principal)
    {
        return principal.GetObjectId() != null && principal.Claims.HasClaimValue(AzureAdSSOConstants.ClaimType_IdentityProviderToken);
    }

    public JwtClaimsHandlerResult? Handle(ClaimsPrincipal principal)
    {
        if (CanHandle(principal) == false)
            throw new ArgumentException(nameof(principal));

        var idpToken = principal.Claims.GetClaimValueOrThrow(AzureAdSSOConstants.ClaimType_IdentityProviderToken);

        var handler = new JwtSecurityTokenHandler();
        var idpSecurityToken = handler.ReadJwtToken(idpToken);
        var idpClaims = idpSecurityToken.Claims.ToList();

        var mainProviderUserId = idpClaims.GetClaimValueOrThrow(AzureAdSSOConstants.ClaimType_Oid);
        var altProviderUserId = principal.GetObjectIdOrThrow();


        var emailAddress = idpClaims.GetClaimValueOrThrow(AzureAdSSOConstants.ClaimType_Upn);
        var name = idpClaims.GetClaimValueOrThrow(AzureAdSSOConstants.ClaimType_Name);

        return new JwtClaimsHandlerResult(mainProviderUserId, altProviderUserId, emailAddress, name);
    }
}

internal class AzureB2CClaimsHandler : IJwtClaimsHandler
{
    public UserAuthProvider Provider => UserAuthProvider.AzureB2C;

    public bool CanHandle(ClaimsPrincipal principal)
    {
        return principal.GetObjectId() != null;
    }

    public JwtClaimsHandlerResult? Handle(ClaimsPrincipal principal)
    {
        if (CanHandle(principal) == false)
            throw new ArgumentException(nameof(principal));

        var providerUserId = principal.GetObjectIdOrThrow();
        var emailAddress = principal.Claims.GetClaimValueOrThrow(AzureAdB2CConstants.ClaimType_Emails);
        var name = principal.Claims.GetClaimValueOrThrow(AzureAdB2CConstants.ClaimType_Name);

        return new JwtClaimsHandlerResult(providerUserId, providerUserId, emailAddress, name);
    }
}