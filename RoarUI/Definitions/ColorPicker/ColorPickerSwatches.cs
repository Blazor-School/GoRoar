using RoarUI.Definitions.ColorPicker;

namespace RoarUI; // Public struct so no deep namespace

public readonly struct ColorPickerSwatches
{
    private readonly object? _value;

    private ColorPickerSwatches(object value, ColorPickerSwatchesKind kind)
    {
        _value = value;
        Kind = kind;
    }

    internal ColorPickerSwatchesKind Kind { get; }

    /// <summary>
    /// Creates swatches from a list of colors.
    /// </summary>
    /// <param name="colors">The colors to show as swatches. Blank entries are ignored.</param>
    public static ColorPickerSwatches FromColors(params string[] colors)
    {
        ArgumentNullException.ThrowIfNull(colors);
        string value = string.Join(";", colors.Where(color => !string.IsNullOrWhiteSpace(color)));

        return new(value, ColorPickerSwatchesKind.Colors);
    }

    /// <summary>
    /// Creates swatches from a list of colors with labels.
    /// </summary>
    /// <param name="swatches">The swatches to show.</param>
    public static ColorPickerSwatches FromSwatchList(params ColorPickerSwatch[] swatches)
    {
        ArgumentNullException.ThrowIfNull(swatches);

        return new(swatches, ColorPickerSwatchesKind.SwatchList);
    }

    public override string ToString() => _value switch
    {
        string value => value,
        ColorPickerSwatch[] swatches => System.Text.Json.JsonSerializer.Serialize(swatches),
        _ => string.Empty
    };
}
