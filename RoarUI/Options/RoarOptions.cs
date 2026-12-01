namespace RoarUI;

/// <summary>
/// Global options for RoarUI, configured through <see cref="RoarExtensions.GoRoar(Microsoft.Extensions.DependencyInjection.IServiceCollection, Action{RoarOptions}?)" />.
/// </summary>
public class RoarOptions
{
    /// <summary>
    /// The default icon family for every icon that does not set its own family, including icons inside components. Some families require a Font Awesome Pro subscription.
    /// </summary>
    public FontAwesomeFamily? DefaultIconFamily { get; set; }

    /// <summary>
    /// The default icon variant for every icon that does not set its own variant, including icons inside components. Some variants require a Font Awesome Pro subscription.
    /// </summary>
    public FontAwesomeVariant? DefaultIconVariant { get; set; }
}
