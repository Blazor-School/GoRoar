using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.JSInterop;
using RoarUI.Utilities;

namespace RoarUI;

/// <summary>
/// Registers custom TextMate grammars for <see cref="RoarCodeHighlighter" />.
/// </summary>
public class CodeGrammarService(IJSRuntime jsRuntime)
{
    private static readonly JsonSerializerOptions GrammarSerializerOptions = new(JsonSerializerDefaults.Web)
    {
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
    };

    private readonly Dictionary<string, CodeGrammar> _grammars = [];
    private readonly Dictionary<string, Task> _registrations = [];

    /// <summary>
    /// Registers a TextMate grammar to highlight another language or replace a built-in one. <see cref="RoarCodeHighlighter" /> waits for the grammar before highlighting, so no extra handling is needed.
    /// Call this method before the code highlighter renders, e.g. in <c>OnInitialized</c> of the page or layout. Registering the same name again replaces the grammar.
    /// </summary>
    /// <param name="name">The language name. It can contain lowercase letters, numbers, hyphens, and underscores.</param>
    /// <param name="grammar">The TextMate grammar.</param>
    public void Register(string name, CodeGrammar grammar)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(name);
        ArgumentNullException.ThrowIfNull(grammar);

        var language = name.ToLowerInvariant();
        _grammars[language] = grammar;
        _registrations.Remove(language);
    }

    internal bool IsRegistered(string? language) => !string.IsNullOrWhiteSpace(language) && _grammars.ContainsKey(language.ToLowerInvariant());

    internal Task EnsureRegisteredAsync(string language)
    {
        language = language.ToLowerInvariant();

        if (!_registrations.TryGetValue(language, out var registration) || registration.IsFaulted || registration.IsCanceled)
        {
            registration = jsRuntime.InvokeVoidAsync(JavascriptFunctionNames.CodeHighlighterRegisterGrammar, $"{InternalPaths.BaseWebAwesomePath}/components/code-highlighter/grammars.js", language, JsonSerializer.Serialize(_grammars[language], GrammarSerializerOptions)).AsTask();
            _registrations[language] = registration;
        }

        return registration;
    }
}
