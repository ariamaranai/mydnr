onunhandledrejection = e => e.preventDefault();
{
  let { action, declarativeNetRequest, runtime } = chrome;
  runtime.onExtensionLoaded.addListener(() => (
    declarativeNetRequest.getEnabledRulesets(rules =>
      action.setIcon({ path: rules.length ? "on.png" : "off.png" }),
    ),
    action.setBadgeBackgroundColor({ color: "#500" }),
    action.setBadgeTextColor({ color: "#fff" })
  ));
  action.onClicked.addListener(() =>
    declarativeNetRequest.getEnabledRulesets(rules =>
      action.setIcon({
        path: {
          rules.length
            ? (
              declarativeNetRequest.updateEnabledRulesets({ disableRulesetIds: ["0"] }),
              "off.png"
            )
            : (
              declarativeNetRequest.updateEnabledRulesets({ enableRulesetIds: ["0"] }),
              "on.png"
            )
        }
      })
    )
  );
  declarativeNetRequest.onRuleMatchedDebug.addListener(info =>
    declarativeNetRequest.setExtensionActionOptions({
      displayActionCountAsBadgeText: !0,
      tabUpdate: {
        increment: 1,
        tabId: info.request.tabId
      }
    })
  );
}
