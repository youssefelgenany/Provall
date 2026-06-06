namespace Proval.API.Constants;

/// <summary>
/// Named CORS policies registered in the application pipeline.
/// </summary>
public static class CorsPolicyNames
{
    /// <summary>
    /// Policy for the Angular web frontend (browser-based, origin-restricted).
    /// </summary>
    public const string AngularFrontend = "AngularFrontend";

    /// <summary>
    /// Policy for the Flutter mobile application (native clients without a fixed browser origin).
    /// </summary>
    public const string FlutterMobile = "FlutterMobile";
}
