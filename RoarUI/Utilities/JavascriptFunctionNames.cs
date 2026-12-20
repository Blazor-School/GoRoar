namespace RoarUI.Utilities;

// Keep this file in sync with the function names in wwwroot/RoarUI.lib.module.js
internal static class JavascriptFunctionNames
{
    /// <summary>
    /// Element/JsObject, JsFunctionName, ...params
    /// </summary>
    public const string ExecuteJsFunctionFromJsObject = "executeJsFunctionFromJsObject";

    /// <summary>
    /// Element, PropertyName, Value
    /// </summary>
    public const string SetObjectProperty = "setObjectProperty";

    /// <summary>
    /// Element, PropertyName, JsonStringValue
    /// </summary>
    public const string SetObjectPropertyWithJson = "setObjectPropertyWithJson";

    /// <summary>
    /// Animation element, playback position in milliseconds.
    /// </summary>
    public const string AnimationSetCurrentTime = "animationSetCurrentTime";

    /// <summary>
    /// Specific for RoarSelectMultiple
    /// </summary>
    public const string SelectSetGetTag = "selectSetGetTag";

    /// <summary>
    /// Element, Template
    /// </summary>
    public const string SliderSetValueFormatter = "sliderSetValueFormatter";

    /// <summary>
    /// Element, Template, Templates per unit
    /// </summary>
    public const string CounterSetValueFormatter = "counterSetValueFormatter";

    /// <summary>
    /// Element, Intl.NumberFormat options
    /// </summary>
    public const string NumberTickerSetValueFormatter = "numberTickerSetValueFormatter";

    /// <summary>
    /// Grammars module path, Name, Grammar JSON
    /// </summary>
    public const string CodeHighlighterRegisterGrammar = "codeHighlighterRegisterGrammar";

    /// <summary>
    /// Element, Symbols (unselected and selected HTML per value), or null for default stars
    /// </summary>
    public const string RatingSetSymbols = "ratingSetSymbols";

    /// <summary>
    /// Element, Viewport rectangle or null to clear the virtual anchor
    /// </summary>
    public const string PopoverSetVirtualAnchor = "popoverSetVirtualAnchor";

    /// <summary>
    /// Lightbox element, whether to return only the current item
    /// </summary>
    public const string LightboxGetItemDetails = "lightboxGetItemDetails";

    /// <summary>
    /// Element, PropertyName
    /// </summary>
    public const string GetObjectProperty = "getObjectProperty";

    /// <summary>
    /// Element, PropertyName
    /// </summary>
    public const string ToggleBooleanProperty = "toggleBooleanProperty";

    /// <summary>
    /// Element, ProeprtyName, DotNetObjectReference, CsharpCallbackMethodName
    /// </summary>
    public const string ObserveProperty = "observeProperty";
}
