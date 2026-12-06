namespace RoarUI.Events;

public class RoarIntersectEventArgs : EventArgs
{
    public IntersectionObserverEntry Entry { get; set; } = default!;
}
