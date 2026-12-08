/* ==========================================================================
   Loam — View 6: Workspace Settings
   General branding, domain/subdomain config, security policies (SSO/2FA),
   and Danger Zone protected by typed-resource-name confirmation modals.
   ========================================================================== */

(function (global) {
  'use strict';

  global.LOAM_VIEWS = global.LOAM_VIEWS || {};

  function renderSettings(container) {
    var Store = global.LoamStore;
    var UI = global.LoamUI;
    var st = Store.getState();
    var tenant = Store.getActiveTenant();
    var sec = tenant.security;

    container.innerHTML =
      '<div class="view-stack">' +
        '<section class="surface surface-moss">' +
          '<div class="row-between" style="align-items:flex-end;">' +
            '<div class="stack-sm">' +
              '<h1 class="display-h1">Workspace Settings</h1>' +
              '<p class="body-muted measure">Configure organization identity, custom domains, SAML SSO &amp; 2FA security enforcement, and protected lifecycle operations for <strong>' + UI.esc(tenant.name) + '</strong>.</p>' +
            '</div>' +
            '<span class="chip chip--chartreuse">' + UI.esc(tenant.plan) + ' Plan · ' + UI.esc(tenant.region) + '</span>' +
          '</div>' +
        '</section>' +

        '<section class="surface surface-paper stack-md">' +
          '<div class="row-between" style="align-items:center;">' +
            '<div class="stack-xs" style="gap:2px;">' +
              '<h2 class="title-lg">Vibrant Color Theme</h2>' +
              '<span class="body-sm">Switch the workspace palette instantly across all views, charts, and surfaces.</span>' +
            '</div>' +
          '</div>' +
          '<div class="theme-preset-grid" role="radiogroup" aria-label="Workspace vibrant color theme">' +
            ((global.LoamApp && global.LoamApp.THEMES) || []).map(function (t) {
              var active = global.LoamApp && global.LoamApp.getTheme() === t.id;
              return (
                '<button type="button" class="theme-preset-card' + (active ? ' is-active' : '') + '" role="radio" aria-checked="' + (active ? 'true' : 'false') + '" data-select-theme="' + UI.esc(t.id) + '">' +
                  '<div class="row-between" style="align-items:center;width:100%;">' +
                    '<strong style="font-size:15px;">' + UI.esc(t.name) + '</strong>' +
                    (active ? '<span class="chip chip--oxblood">Active</span>' : '') +
                  '</div>' +
                  '<span class="body-sm">' + UI.esc(t.desc) + '</span>' +
                  '<div class="theme-swatch-strip" aria-hidden="true">' +
                    t.swatches.map(function (hex) {
                      return '<span class="theme-swatch-dot" style="background:' + hex + ';"></span>';
                    }).join('') +
                  '</div>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</section>' +

        '<section class="split-2col--even">' +
          /* General Branding & Domain / Subdomain */
          '<form id="settings-general-form" class="surface surface-paper stack-md">' +
            '<h2 class="title-lg">Branding &amp; Domains</h2>' +

            '<div class="field-group">' +
              '<label for="set-name" class="caps-label">Organization Display Name</label>' +
              '<input id="set-name" class="pill-input" type="text" required value="' + UI.esc(tenant.name) + '" />' +
            '</div>' +

            '<div class="grid-2">' +
              '<div class="field-group">' +
                '<label for="set-subdomain" class="caps-label">Subdomain Slug</label>' +
                '<input id="set-subdomain" class="pill-input mono" type="text" value="' + UI.esc(tenant.subdomain) + '" />' +
                '<span class="body-sm mono">https://' + UI.esc(tenant.subdomain) + '.workspace.example</span>' +
              '</div>' +
              '<div class="field-group">' +
                '<label for="set-region" class="caps-label">Data Residency</label>' +
                '<select id="set-region" class="select-input">' +
                  '<option value="us-east-1"' + (tenant.region === 'us-east-1' ? ' selected' : '') + '>us-east-1 (Virginia)</option>' +
                  '<option value="us-west-2"' + (tenant.region === 'us-west-2' ? ' selected' : '') + '>us-west-2 (Oregon)</option>' +
                  '<option value="eu-central-1"' + (tenant.region === 'eu-central-1' ? ' selected' : '') + '>eu-central-1 (Frankfurt)</option>' +
                '</select>' +
              '</div>' +
            '</div>' +

            '<div class="field-group">' +
              '<div class="row-between" style="align-items:center;">' +
                '<label for="set-domain" class="caps-label">Custom Primary Domain</label>' +
                '<span class="chip chip--chartreuse">TLS Verified</span>' +
              '</div>' +
              '<input id="set-domain" class="pill-input mono" type="text" value="' + UI.esc(tenant.domain) + '" />' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="set-email" class="caps-label">Security &amp; Billing Contact Email</label>' +
              '<input id="set-email" class="pill-input" type="email" value="' + UI.esc(tenant.supportEmail) + '" />' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="set-webhook" class="caps-label">SIEM / Event Webhook Endpoint</label>' +
              '<input id="set-webhook" class="pill-input mono" type="url" value="' + UI.esc(tenant.webhookUrl) + '" />' +
            '</div>' +

            '<div style="margin-top:auto;padding-top:6px;">' +
              UI.splitCta({ label: 'Save Branding & Domain', variant: 'chartreuse', type: 'submit' }) +
            '</div>' +
          '</form>' +

          /* Security Policies (Paper surface) */
          '<form id="settings-security-form" class="surface surface-paper stack-md">' +
            '<h2 class="title-lg">Security Policies</h2>' +

            '<div class="callout-sand stack-md">' +
              '<div class="row-between" style="align-items:center;">' +
                '<div class="stack-xs" style="gap:2px;">' +
                  '<span style="font-weight:700;font-size:15px;">Enforce SAML 2.0 / OIDC SSO</span>' +
                  '<span class="body-sm">Require identity provider sign-in for all seats</span>' +
                '</div>' +
                '<button type="button" class="toggle-pill" role="switch" aria-checked="' + (sec.ssoEnforced ? 'true' : 'false') + '" data-toggle-sec="ssoEnforced" aria-label="Toggle SSO enforcement"></button>' +
              '</div>' +
              '<div style="height:1px;background:var(--soil-stroke);"></div>' +
              '<div class="row-between" style="align-items:center;">' +
                '<div class="stack-xs" style="gap:2px;">' +
                  '<span style="font-weight:700;font-size:15px;">Mandatory 2FA / Hardware MFA</span>' +
                  '<span class="body-sm">Block privileged RBAC &amp; flag mutations without 2FA</span>' +
                '</div>' +
                '<button type="button" class="toggle-pill" role="switch" aria-checked="' + (sec.mfaRequired ? 'true' : 'false') + '" data-toggle-sec="mfaRequired" aria-label="Toggle 2FA requirement"></button>' +
              '</div>' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="sec-idp" class="caps-label">Configured Identity Provider</label>' +
              '<select id="sec-idp" class="select-input">' +
                ['SAML 2.0 Identity Provider', 'OIDC Enterprise Federation', 'Directory Sync (SCIM 2.0)', 'Custom SAML Provider', 'Not Configured'].map(function (idp) {
                  return '<option value="' + UI.esc(idp) + '"' + (sec.ssoProvider === idp ? ' selected' : '') + '>' + UI.esc(idp) + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +

            '<div class="grid-2">' +
              '<div class="field-group">' +
                '<label for="sec-timeout" class="caps-label">Session Timeout (Hours)</label>' +
                '<input id="sec-timeout" class="pill-input tabular" type="number" min="1" max="168" value="' + sec.sessionTimeoutHours + '" />' +
              '</div>' +
              '<div class="field-group">' +
                '<label for="sec-retention" class="caps-label">Audit Log Retention (Days)</label>' +
                '<input id="sec-retention" class="pill-input tabular" type="number" min="30" max="2555" value="' + sec.auditRetentionDays + '" />' +
              '</div>' +
            '</div>' +

            '<div class="field-group">' +
              '<label for="sec-allowlist" class="caps-label">CIDR IP Allowlist (Comma-Separated)</label>' +
              '<input id="sec-allowlist" class="pill-input mono" type="text" placeholder="198.51.100.0/24, 203.0.113.18/32" value="' + UI.esc(sec.ipAllowlist) + '" />' +
            '</div>' +

            '<div style="margin-top:auto;padding-top:6px;">' +
              UI.splitCta({ label: 'Update Security Policy', variant: 'oxblood', type: 'submit' }) +
            '</div>' +
          '</form>' +
        '</section>' +

        /* Danger Zone Slab (Oxblood with typed-name confirmation modals) */
        '<section class="surface surface-oxblood stack-md">' +
          '<h2 class="title-lg">Danger Zone</h2>' +

          '<div class="dense-list">' +
            '<div class="dense-row">' +
              UI.icon('lock', 20) +
              '<div class="stack-xs" style="gap:2px;">' +
                '<span style="font-weight:700;font-size:16px;">Rotate All Production API Signing Keys</span>' +
                '<span class="body-sm" style="color:var(--lilac);">Immediately invalidates existing service bearer tokens and issues a fresh signing key generation.</span>' +
              '</div>' +
              '<button type="button" class="pill-btn" data-danger-rotate>Rotate Keys</button>' +
            '</div>' +

            '<div class="dense-row">' +
              UI.icon('refresh', 20) +
              '<div class="stack-xs" style="gap:2px;">' +
                '<span style="font-weight:700;font-size:16px;">Purge Staging Environment Data</span>' +
                '<span class="body-sm" style="color:var(--lilac);">Clears ephemeral staging webhook buffers and test fixtures without touching Production.</span>' +
              '</div>' +
              '<button type="button" class="pill-btn" data-danger-purge>Purge Staging</button>' +
            '</div>' +

            '<div class="dense-row">' +
              UI.icon('trash', 20) +
              '<div class="stack-xs" style="gap:2px;">' +
                '<span style="font-weight:700;font-size:16px;">Delete Organization Workspace</span>' +
                '<span class="body-sm" style="color:var(--lilac);">Permanently removes <strong>' + UI.esc(tenant.name) + '</strong>, revokes all seats, and archives the final deletion diff.</span>' +
              '</div>' +
              '<button type="button" class="pill-btn pill-btn--danger" data-danger-delete' + (st.tenants.length <= 1 ? ' disabled title="At least one organization must remain"' : '') + '>Delete Organization</button>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';

    /* Bindings */
    container.querySelectorAll('[data-select-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-select-theme');
        if (global.LoamApp && typeof global.LoamApp.setTheme === 'function') {
          var chosen = global.LoamApp.setTheme(id);
          UI.toast('Applied ' + chosen.name + ' theme', 'chartreuse');
        }
      });
    });

    var genForm = container.querySelector('#settings-general-form');
    if (genForm) {
      genForm.addEventListener('submit', function (e) {
        e.preventDefault();
        Store.updateTenantSettings(tenant.id, {
          name: genForm.querySelector('#set-name').value.trim() || tenant.name,
          subdomain: genForm.querySelector('#set-subdomain').value.trim() || tenant.subdomain,
          region: genForm.querySelector('#set-region').value,
          domain: genForm.querySelector('#set-domain').value.trim() || tenant.domain,
          supportEmail: genForm.querySelector('#set-email').value.trim() || tenant.supportEmail,
          webhookUrl: genForm.querySelector('#set-webhook').value.trim() || tenant.webhookUrl
        }, 'Updated general branding, custom domain, and routing settings for ' + tenant.name + '.');
        global.LoamApp.rerender();
        UI.toast('Workspace branding & domain saved (audit logged)', 'chartreuse');
      });
    }

    container.querySelectorAll('[data-toggle-sec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-toggle-sec');
        var patch = { security: {} };
        patch.security[key] = !tenant.security[key];
        Store.updateTenantSettings(
          tenant.id,
          patch,
          (patch.security[key] ? 'Enabled ' : 'Disabled ') + (key === 'ssoEnforced' ? 'SAML SSO enforcement' : 'mandatory 2FA') + ' for ' + tenant.name + '.'
        );
        global.LoamApp.rerender();
        UI.toast('Security policy toggled and recorded in Audit Log', 'chartreuse');
      });
    });

    var secForm = container.querySelector('#settings-security-form');
    if (secForm) {
      secForm.addEventListener('submit', function (e) {
        e.preventDefault();
        Store.updateTenantSettings(tenant.id, {
          security: {
            ssoProvider: secForm.querySelector('#sec-idp').value,
            sessionTimeoutHours: Number(secForm.querySelector('#sec-timeout').value) || 12,
            auditRetentionDays: Number(secForm.querySelector('#sec-retention').value) || 365,
            ipAllowlist: secForm.querySelector('#sec-allowlist').value.trim()
          }
        }, 'Updated SSO provider, session timeout, and IP allowlist for ' + tenant.name + '.');
        global.LoamApp.rerender();
        UI.toast('Security policies saved (audit logged)', 'chartreuse');
      });
    }

    var rotBtn = container.querySelector('[data-danger-rotate]');
    if (rotBtn) {
      rotBtn.addEventListener('click', function () {
        UI.openConfirmModal({
          title: 'Rotate All Production API Keys',
          description: 'All existing service bearer tokens for ' + tenant.name + ' will be immediately revoked and replaced with a new key prefix.',
          resourceName: tenant.slug,
          confirmLabel: 'Rotate Signing Keys',
          variant: 'terracotta',
          onConfirm: function () {
            var prefix = Store.rotateApiKeys(tenant.id);
            global.LoamApp.rerender();
            UI.toast('API keys rotated — new prefix ' + prefix + ' (audit logged)', 'terracotta');
          }
        });
      });
    }

    var purgeBtn = container.querySelector('[data-danger-purge]');
    if (purgeBtn) {
      purgeBtn.addEventListener('click', function () {
        UI.openConfirmModal({
          title: 'Purge Staging Environment Data',
          description: 'This clears staging webhook queues and ephemeral test data for ' + tenant.name + '.',
          resourceName: tenant.slug,
          confirmLabel: 'Purge Staging',
          variant: 'terracotta',
          onConfirm: function () {
            Store.purgeStagingData(tenant.id);
            global.LoamApp.rerender();
            UI.toast('Staging data purged for ' + tenant.name + ' (audit logged)', 'chartreuse');
          }
        });
      });
    }

    var delBtn = container.querySelector('[data-danger-delete]');
    if (delBtn && !delBtn.disabled) {
      delBtn.addEventListener('click', function () {
        UI.openConfirmModal({
          title: 'Delete Organization Workspace',
          description: 'This permanently deletes "' + tenant.name + '" and switches your active scope to another workspace. Type the exact organization name to confirm.',
          resourceName: tenant.name,
          confirmLabel: 'Delete Organization',
          variant: 'terracotta',
          onConfirm: function () {
            var deletedName = tenant.name;
            if (Store.deleteTenant(tenant.id)) {
              global.LoamApp.navigate('tenants');
              UI.toast('Deleted organization "' + deletedName + '" (audit logged)', 'terracotta');
            }
          }
        });
      });
    }
  }

  global.LOAM_VIEWS.settings = renderSettings;
})(window);
