# RoarUI

RoarUI is a Blazor component library built on Web Awesome. It combines strongly
typed C# APIs with flexible string values and syntax designed to stay close to
native Blazor and HTML.

## Highlights

- **Built on Web Awesome:** Inherit Web Awesome's components and styling flexibility,
  including custom variants for buttons, toasts, and other components.
- **Typed APIs with string flexibility:** Choose discoverable C# values such as
  `ButtonVariant.Neutral`, or supply strings for your custom variants. Define the
  corresponding styles in your CSS or theme.
- **Familiar Blazor and HTML syntax:** Use standard HTML attributes such as `class`,
  `style`, and `id`, alongside Blazor binding and events such as `@bind-Value` and `@onclick`.
- **Blazor form integration:** Use input components with `EditForm` and C# validation,
  including DataAnnotations.

## Requirements

- A Blazor application targeting .NET 11.
- Interactive rendering for C# event handlers and two-way binding.

## Install RoarUI

Run the following command in your Blazor application's project directory:

```sh
dotnet add package RoarUI
```

Add the RoarUI namespace to your application's `_Imports.razor` file. In a Blazor
Web App, this file is usually in the `Components` directory:

```razor
@using RoarUI
```

In `Program.cs`, import the namespace and register RoarUI services after creating
`builder` and before calling `builder.Build()`:

```csharp
using RoarUI;
```

```csharp
builder.Services.GoRoar();
```

Then follow the setup for your application type below.

## Blazor Web App

For a Blazor Web App using Interactive Server rendering, wrap the existing
`Routes` component with `GoRoar` in the body of `Components/App.razor`:

```razor
<GoRoar>
    <Routes @rendermode="InteractiveServer" />
</GoRoar>
```

Keep the application's existing document structure and Blazor script. The example
assumes Interactive Server rendering is already configured in `Program.cs` and
`@using static Microsoft.AspNetCore.Components.Web.RenderMode` is available in
`Components/_Imports.razor`.

Apply the interactive render mode to `Routes`. Keep the `GoRoar` wrapper outside
that render mode boundary.

### Asset setup

RoarUI loads stylesheets, component scripts, and theme updates through
`RoarAsset`. Add it once inside the `<head>` element of `Components/App.razor`:

```razor
<RoarAsset @rendermode="InteractiveServer" />
```

## Blazor WebAssembly Standalone

In `App.razor`, wrap your existing `Router` component with `GoRoar`. Keep your
application's existing routing configuration inside the wrapper:

```razor
<GoRoar>
    <Router AppAssembly="@typeof(App).Assembly">
        <Found Context="routeData">
            <RouteView RouteData="@routeData" DefaultLayout="@typeof(MainLayout)" />
            <FocusOnNavigate RouteData="@routeData" Selector="h1" />
        </Found>
    </Router>
</GoRoar>
```

Standalone WebAssembly runs interactively without an `@rendermode` attribute.

### Asset setup

RoarUI uses `RoarAsset` to load stylesheets, component
scripts, and theme updates. In `Program.cs`, register it alongside the existing
root components, before `builder.Build()`:

```csharp
builder.RootComponents.Add<RoarAsset>("head::after");
```

## Versioning

RoarUI versions follow the `Major.Minor.Patch` format, but the parts do not carry
their Semantic Versioning meanings:

| Part | Meaning | Example |
|------|---------|---------|
| Major | The .NET version RoarUI targets | `11.x.x` targets .NET 11 |
| Minor | Increases when a release contains breaking changes | `11.0.x` → `11.1.0` |
| Patch | Increases for releases without breaking changes, including bug fixes and new features | `11.0.1` → `11.0.2` |

A minor version update such as `11.0.x` → `11.1.0` may require changes to your code.
Check the release notes before upgrading. Patch updates within the same minor version
are safe to apply.

To receive only non-breaking updates with a floating version, pin the minor version
(for example `11.0.*`) instead of the major version (`11.*`).

## License

RoarUI is licensed under the [MIT License](LICENSE.txt). Third-party software
distributed with RoarUI retains its own licenses; see [NOTICE.txt](NOTICE.txt).

## Contact

Contact: info@blazorschool.com
