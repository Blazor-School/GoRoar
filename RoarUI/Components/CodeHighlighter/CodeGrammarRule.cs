namespace RoarUI;

/// <summary>
/// A rule of a <see cref="CodeGrammar" />. Use <see cref="Match" /> for a single-line token, <see cref="Begin" /> and <see cref="End" /> for a region, or <see cref="Include" /> to reuse other rules.
/// Regular expressions use JavaScript syntax, not Oniguruma. Scope names starting with comment, string, keyword, constant, storage, variable, punctuation, entity, or support are colored, as are scopes containing numeric, operator, boolean, regexp, or attribute-name.
/// </summary>
public class CodeGrammarRule
{
    /// <summary>
    /// Reuses other rules: <c>#name</c> for a rule in <see cref="CodeGrammar.Repository" />, <c>$self</c> for the whole grammar, or another grammar's scope name such as <c>source.css</c>.
    /// </summary>
    public string? Include { get; set; }

    /// <summary>
    /// A regular expression that matches a token on a single line.
    /// </summary>
    public string? Match { get; set; }

    /// <summary>
    /// The scope name given to the whole match or region, e.g. <c>keyword.control.todo</c>.
    /// </summary>
    public string? Name { get; set; }

    /// <summary>
    /// A regular expression that starts a region.
    /// </summary>
    public string? Begin { get; set; }

    /// <summary>
    /// A regular expression that ends a region started by <see cref="Begin" />. Back-references such as <c>\1</c> refer to groups of the begin match.
    /// </summary>
    public string? End { get; set; }

    /// <summary>
    /// The scope name given to the content between <see cref="Begin" /> and <see cref="End" />, excluding the delimiters.
    /// </summary>
    public string? ContentName { get; set; }

    /// <summary>
    /// Scope names for capture groups of <see cref="Match" />, keyed by group number. Also used for <see cref="Begin" /> and <see cref="End" /> when their own captures are not set.
    /// </summary>
    public Dictionary<int, CodeGrammarCapture>? Captures { get; set; }

    /// <summary>
    /// Scope names for capture groups of <see cref="Begin" />, keyed by group number.
    /// </summary>
    public Dictionary<int, CodeGrammarCapture>? BeginCaptures { get; set; }

    /// <summary>
    /// Scope names for capture groups of <see cref="End" />, keyed by group number.
    /// </summary>
    public Dictionary<int, CodeGrammarCapture>? EndCaptures { get; set; }

    /// <summary>
    /// Rules applied inside a region, or the rules of a repository entry that groups several rules.
    /// </summary>
    public List<CodeGrammarRule>? Patterns { get; set; }

    /// <summary>
    /// When <c>true</c>, inner <see cref="Patterns" /> win over <see cref="End" /> when both match at the same position.
    /// </summary>
    public bool? ApplyEndPatternLast { get; set; }
}
