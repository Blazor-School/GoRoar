namespace RoarUI;

/// <summary>
/// A TextMate grammar for <see cref="RoarCodeHighlighter" />. Register it with <see cref="CodeGrammarService.RegisterAsync(string, CodeGrammar)" />.
/// </summary>
public class CodeGrammar
{
    /// <summary>
    /// The unique scope name of the grammar, e.g. <c>source.todo</c>. Other grammars include it by this name.
    /// </summary>
    public required string ScopeName { get; set; }

    /// <summary>
    /// The top-level rules, tried in order.
    /// </summary>
    public List<CodeGrammarRule> Patterns { get; set; } = [];

    /// <summary>
    /// Named rules that other rules reference with <c>#name</c> in <see cref="CodeGrammarRule.Include" />.
    /// </summary>
    public Dictionary<string, CodeGrammarRule>? Repository { get; set; }

    /// <summary>
    /// The language names of other grammars this grammar includes, e.g. <c>c</c>. They load before this grammar is used.
    /// </summary>
    public List<string>? Dependencies { get; set; }
}
