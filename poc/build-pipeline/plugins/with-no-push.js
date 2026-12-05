// Remove o entitlement de push (aps-environment): Apple ID gratuito não assina push (DEC-031).
// Notificações locais continuam funcionando.
const { withEntitlementsPlist } = require('expo/config-plugins');

module.exports = function withNoPush(config) {
  if (config.ios && config.ios.entitlements) {
    delete config.ios.entitlements['aps-environment'];
  }
  return withEntitlementsPlist(config, (cfg) => {
    delete cfg.modResults['aps-environment'];
    return cfg;
  });
};
