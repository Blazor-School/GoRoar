using Microsoft.AspNetCore.Components;
using RoarUI.Theme;
using RoarUI.Theme.Providers;

namespace RoarUI;

public class ThemeService
{
    [PersistentState]
    public ThemeMode Mode
    {
        get;
        set
        {
            if (field != value)
            {
                field = value;
                OnModeChanged?.Invoke(this, value);
            }
        }
    } = ThemeMode.Light;

    [PersistentState]
    public RoarTheme CurrentTheme { get; set; } = new();

    public event EventHandler<RoarTheme?>? OnThemeLoaded;
    public event EventHandler<ThemeMode>? OnModeChanged;

    /// <summary>
    /// Sets the theme mode.
    /// </summary>
    /// <param name="mode">The mode to apply.</param>
    public void SetMode(ThemeMode mode) => Mode = mode;

    /// <summary>
    /// Switches between light and dark mode.
    /// </summary>
    public void ToggleMode() => SetMode(Mode == ThemeMode.Light ? ThemeMode.Dark : ThemeMode.Light);

    /// <summary>
    /// Loads a theme from the specified provider and applies it.
    /// </summary>
    /// <param name="themeProvider">The provider to read the theme from.</param>
    public async Task LoadThemeAsync(IThemeProvider themeProvider)
    {
        var theme = await themeProvider.GetThemeAsync();
        LoadTheme(theme);
    }

    /// <summary>
    /// Applies the specified theme.
    /// </summary>
    /// <param name="theme">The theme to apply.</param>
    public void LoadTheme(RoarTheme theme)
    {
        theme.Tokens ??= new();
        theme.Tokens.RestoreBuiltInVariantDefaults();
        CurrentTheme = theme;
        OnThemeLoaded?.Invoke(this, theme);
    }

    /// <summary>
    /// Notifies subscribers that the current theme has changed.
    /// </summary>
    public void NotifyThemeChanged() => OnThemeLoaded?.Invoke(this, CurrentTheme);
}
