namespace RoarUI.Theme.Providers;

public interface IThemeProvider
{
    /// <summary>
    /// Reads the theme.
    /// </summary>
    Task<RoarTheme> GetThemeAsync();
}
