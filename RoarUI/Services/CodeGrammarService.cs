using Microsoft.JSInterop;
using RoarUI.Utilities;
using System.Text.Json;
using System.Text.Json.Serialization;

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

    /// <summary>
    /// Registers a TextMate grammar in the browser to highlight another language or replace a built-in one. Code highlighters already showing that language are highlighted again once it is registered.
    /// It uses JavaScript interop, so call it once the page is interactive, e.g. in <c>OnAfterRenderAsync</c> on the first render. Registering the same name again replaces the grammar.
    /// </summary>
    /// <param name="name">The language name. It can contain lowercase letters, numbers, hyphens, and underscores.</param>
    /// <param name="grammar">The TextMate grammar.</param>
    public async Task RegisterAsync(string name, CodeGrammar grammar)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(name);
        ArgumentNullException.ThrowIfNull(grammar);

        string language = name.ToLowerInvariant();
        await jsRuntime.InvokeVoidAsync(JavascriptFunctionNames.CodeHighlighterRegisterGrammar, $"{InternalPaths.BaseWebAwesomePath}/components/code-highlighter/grammars.js", language, JsonSerializer.Serialize(grammar, GrammarSerializerOptions));
    }
}
