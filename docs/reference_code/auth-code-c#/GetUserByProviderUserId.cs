//NOTES: This is reponsible for getting user information form the database based on the Azure Entra Object Id poassed in the token.
// Users are added to the DB in advance via an admin process.
// Internal users link to Entra an user.
// External users are created in Entra via an admin backend using GraphAPI.
// Users are matched based on the Entra ObjectID - if not found the primaryEmailAddress claim is used.
//If a user uis not in the local DB they cannot access the product. This is a whitelist and allows us to store extra metadata about the user - eg. application specific permissions.

public sealed class GetUserByProviderUserIdHandler : IQueryHandler<GetUserByProviderUserId, GetUserByProviderUserIdResponse>
{
    private readonly IMapper _mapper;
    private readonly ILeadManagementUnitOfWork _unitOfWork;
    private readonly IDateTimeProvider _dateTimeProvider;
    private readonly ILogger _logger;

    public GetUserByProviderUserIdHandler(IMapper mapper, ILeadManagementUnitOfWork unitOfWork, IDateTimeProvider dateTimeProvider, ILogger logger)
    {
        _unitOfWork = unitOfWork ?? throw new ArgumentNullException(nameof(unitOfWork));
        _mapper = mapper ?? throw new ArgumentNullException(nameof(mapper));
        _dateTimeProvider = dateTimeProvider ?? throw new ArgumentNullException(nameof(dateTimeProvider));
        _logger = logger ?? throw new ArgumentNullException(nameof(logger));
    }

    public async Task<GetUserByProviderUserIdResponse> Handle(GetUserByProviderUserId request, CancellationToken cancellationToken)
    {
        var userRepo = _unitOfWork.Repository<User>();


        var providerUserId = request.ProviderUserId;
        var altProviderUserId = request.AltProviderUserId;

        var dtoNow = _dateTimeProvider.LocalNow.ToDateTimeUnspecified();

        //Try to get user by providerUserId
        var user = await userRepo.FirstOrDefaultAsync(
            u => u.ProviderUserId != null 
            && (u.ProviderUserId.EndsWith(providerUserId) || u.ProviderUserId.EndsWith(altProviderUserId))
        );

        //No user found with providerUserId, try primaryEmailAddress as userName
        if (user == null)
        {
            _logger.LogWarning($"No user found with providerUserId='{providerUserId}' or altProviderUserId='{altProviderUserId}'");

            user = await userRepo.FirstOrDefaultAsync(u => u.UserName == request.PrimaryEmailAddress.ToLower());

            if (user != null)
            {
                //User is already paired with another provider
                if (string.IsNullOrWhiteSpace(user.ProviderUserId) == false)
                    return new GetUserByProviderUserIdResponse(UserProviderStatus.UserPairedWithAnotherProvider, null, null, null);

                //User is not already paired with another provider, so pair them
                UpdateUser(user, request, UserRoleMap.ToProviderId(request.Provider, providerUserId), dtoNow);
            }
        }

        if (user == null)
            return new GetUserByProviderUserIdResponse(UserProviderStatus.UserNotFound, null, null, null);

        //Always store the main token, ie from IDP.OID claim in the case of SSO
        if (user.ProviderUserId != providerUserId)
            user.ProviderUserId = UserRoleMap.ToProviderId(request.Provider, providerUserId);

        user.LastActivityDate = dtoNow;


        //Persist
        await _unitOfWork.SaveChangesAsync();


        return new GetUserByProviderUserIdResponse
        (
            UserProviderStatus.Ok,
            user.IsActiveWithinApp,
            user.Id,            
            [UserRoleMap.ToUserRole(user.UserType)],
            UserRoleMap.ToUserStatus(user.UserStatusId)
        );
    }

    private static void UpdateUser(User user, GetUserByProviderUserId request, string providerUserId, DateTimeOffset dtoNow)
    {
        user.ProviderUserId = providerUserId;
        user.FullName = request.Name;
        user.Email = request.PrimaryEmailAddress.ToLower();
    }
}