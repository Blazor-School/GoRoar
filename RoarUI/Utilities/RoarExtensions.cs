using Microsoft.AspNetCore.Components.Infrastructure;
using Microsoft.AspNetCore.Components.Web;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using RoarUI.Components;
using RoarUI.Components.Dropdown;
using RoarUI.Services;
using RoarUI.Theme;

namespace RoarUI;

public static class RoarExtensions
{
    /// <summary>
    /// Registers the RoarUI services.
    /// </summary>
    /// <param name="services">The service collection.</param>
    /// <param name="configure">Configures the global <see cref="RoarOptions" />, such as the default icon family and variant.</param>
    /// <returns>The same service collection for chaining.</returns>
    public static IServiceCollection GoRoar(this IServiceCollection services, Action<RoarOptions>? configure = null)
    {
        var options = new RoarOptions();
        configure?.Invoke(options);
        services.AddSingleton(options);
        services.AddScoped<RoarDependencyService>();
        services.AddScoped<CodeGrammarService>();
        services.TryAddEnumerable(ServiceDescriptor.Scoped<IVariantCssRenderer, SharedVariantCssRenderer>());
        services.TryAddEnumerable(ServiceDescriptor.Scoped<IVariantCssRenderer, DropdownItemCssRenderer>());

        if (OperatingSystem.IsBrowser())
        {
            services.AddSingleton<ThemeService>();
        }
        else
        {
            services.AddScoped<ThemeService>();
            RegisterPersistentComponentStateServiceCollectionExtensions.AddPersistentServiceRegistration<ThemeService>(services, RenderMode.InteractiveAuto);
        }

        return services;
    }
}
