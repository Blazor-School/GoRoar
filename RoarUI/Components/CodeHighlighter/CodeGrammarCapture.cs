namespace RoarUI;

/// <summary>
/// The scope of a capture group in a <see cref="CodeGrammarRule" />. A string converts implicitly, e.g. <c>[1] = "keyword.control.todo"</c>.
/// </summary>
public class CodeGrammarCapture
{
    /// <summary>
    /// The scope name given to the capture group, e.g. <c>keyword.control.todo</c>.
    /// </summary>
    public required string Name { get; set; }

    /// <summary>
    /// Creates a capture with the given scope name.
    /// </summary>
    /// <param name="name">The scope name.</param>
    public static implicit operator CodeGrammarCapture(string name) => new() { Name = name };
}
