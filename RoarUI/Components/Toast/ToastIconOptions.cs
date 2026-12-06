namespace RoarUI;

/// <summary>
/// The icon displayed at the start of a notification.
/// </summary>
public class ToastIconOptions
{
    public required string Name { get; set; }

    public string? Library { get; set; }

    public FontAwesomeFamily? Family { get; set; }

    public FontAwesomeVariant? Variant { get; set; }

    /// <summary>
    /// Creates icon options from an icon name.
    /// </summary>
    /// <param name="name">The name of the icon.</param>
    public static implicit operator ToastIconOptions(string name) => new() { Name = name };
}
