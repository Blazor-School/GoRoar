namespace RoarUI.Events;

/// <summary>
/// The colors extracted from an ambiance's image. Palette has up to five colors, most common first.
/// </summary>
public record AmbianceLoadEventArgs(AmbianceColor[] Palette, AmbianceColor? Accent, AmbianceColor? Lightest, AmbianceColor? Darkest);
