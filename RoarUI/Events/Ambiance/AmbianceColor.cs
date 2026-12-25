namespace RoarUI.Events;

/// <summary>
/// A color extracted from an image. Color and On are hex strings, where On is black or white, whichever has more contrast with Color. Proportion is how much of the image the color covers, from 0 to 1.
/// </summary>
public record AmbianceColor(string Color, string On, double Proportion);
