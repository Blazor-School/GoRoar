namespace RoarUI.Events;

/// <summary>
/// A snapshot of a tracked element's intersection with the root. TargetId is empty when the element has no ID. RootBounds is null when the root is unavailable.
/// </summary>
public record IntersectionObserverEntry(string TargetId, bool IsIntersecting, double IntersectionRatio, double Time, IntersectionObserverRect BoundingClientRect, IntersectionObserverRect IntersectionRect, IntersectionObserverRect? RootBounds);
