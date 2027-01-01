
/* EcoPower shared contact modal — Zoho CRM Web-to-Lead */
(function () {
  'use strict';

  var MODAL_URL = '/components/contact-modal.html';
  var FORM_ID = 'webform7281015000001697001';
  var lastFocusedElement = null;
  var toastTimer = null;


  var serviceOptions = {"energy-audits":["Home Energy Audits","Blower Door Testing","Thermal Imaging","Duct Leakage Testing","New Construction Energy Testing","Combustion Safety Testing","Ventilation Testing"],"insulation":["Attic Insulation","Blown-In Insulation","Insulation Removal & Replacement","Air Sealing","Crawl Space Encapsulation","Basement Insulation","Spray Foam Insulation","Dense Pack Insulation"],"hvac":["Air Conditioning","Heating Systems","Heat Pump Systems","Ductless Mini-Splits","Heat Pump Water Heaters","Home Electrification","Smart Thermostats","HVAC Repair & Maintenance","Commercial HVAC Tune-Ups","EV Charging Stations"],"rebates-financing":["BGE Home Performance","Electrification Incentives","HVAC Rebates","Insulation Rebates","Financing Options","Check Your Eligibility"],"other":["General inquiry","Other service"]};
  function populateServices(modal, preferred) {
    var category = modal.querySelector('#serviceCategory');
    var interest = modal.querySelector('#interest');
    if (!category || !interest) return;
    interest.replaceChildren(new Option('Select a service (optional)', ''));
    (serviceOptions[category.value] || []).forEach(function(name){ interest.add(new Option(name,name)); });
    if (preferred && (serviceOptions[category.value] || []).indexOf(preferred) !== -1) interest.value=preferred;
  }
  function preselect(modal, trigger) {
    var category = modal.querySelector('#serviceCategory');
    if (!category) return;
    var requested = trigger && trigger.dataset.serviceCategory || document.body.dataset.serviceCategory;
    var interest = trigger && trigger.dataset.serviceInterest || document.body.dataset.serviceInterest;
    if (serviceOptions[requested]) category.value = requested;
    populateServices(modal, interest);
  }

  function getModal() {
    return document.getElementById('contactModal');
  }

  function openModal(event) {
    var modal = getModal();
    if (!modal) return;

    if (event) event.preventDefault();

    preselect(modal, event && event.target.closest('.open-contact'));

    lastFocusedElement = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    var mainNav = document.getElementById('mainNav');
    var menuToggle = document.getElementById('menuToggle');

    if (mainNav && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    }

    window.setTimeout(function () {
      var firstField = modal.querySelector(
        'input:not([type="hidden"]):not([style*="display:none"]), select, textarea, button'
      );
      if (firstField) firstField.focus();
    }, 20);
  }

  function closeModal() {
    var modal = getModal();
    if (!modal) return;

    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    if (
      lastFocusedElement &&
      typeof lastFocusedElement.focus === 'function'
    ) {
      lastFocusedElement.focus();
    }
  }

  function showSuccessToast(message) {
    var toast = document.getElementById('ecopowerSuccessToast');

    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'ecopowerSuccessToast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');

      Object.assign(toast.style, {
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#167a45',
        color: '#ffffff',
        padding: '14px 22px',
        borderRadius: '8px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.22)',
        zIndex: '2147483647',
        maxWidth: 'calc(100% - 32px)',
        width: 'max-content',
        textAlign: 'center',
        fontSize: '15px',
        lineHeight: '1.5'
      });

      document.body.appendChild(toast);
    }

    toast.textContent =
      message ||
      "Thank you! We've received your request and will be in touch soon.";

    toast.hidden = false;
    toast.style.display = 'block';

    if (toastTimer) window.clearTimeout(toastTimer);

    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
      toast.style.display = 'none';
    }, 5000);
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest
      ? event.target.closest('.open-contact')
      : null;

    if (trigger) {
      openModal(event);
      return;
    }

    var closeButton = event.target.closest
      ? event.target.closest('#modalClose')
      : null;

    if (closeButton) {
      closeModal();
      return;
    }

    var modal = getModal();
    if (modal && event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', function (event) {
    var modal = getModal();

    if (
      event.key === 'Escape' &&
      modal &&
      modal.classList.contains('open')
    ) {
      closeModal();
    }
  });

  function loadExternalScript(src, id) {
    if (document.getElementById(id)) return;

    var script = document.createElement('script');
    script.id = id;
    script.src = src;
    script.async = true;
    document.head.appendChild(script);
  }

  function initializeZohoForm() {
    var form = document.getElementById(FORM_ID);

    if (!form || form.dataset.ecopowerBound === 'true') return;

    form.dataset.ecopowerBound = 'true';

    // Zoho CRM Webform tracking.

    loadExternalScript(
      'https://crm.zohopublic.com/crm/WebFormServlet?rid=b807969c03b4e91dc89c58e9fe425936c941dd10aec4c128ed3cffd28d50970d',
      'ecopower-zoho-webform-servlet'
    );

    loadExternalScript(
      'https://crm.zohopublic.com/crm/WebFormAnalyticsServeServlet?rid=a437f73c51e2dd0807e296be0fde1f2eb363ad693d7e7b0d21cac9e3d3f41ef64ad75a3b827552f0d97ab1ff3979a798gid2e221c3d93f5602dd526e38fe847fe88bf2f90c0e21c7b789851483fb8ca0627gidcc05969b77bbbb682930b93aa39d32384fe666a58c40df2b217fa3ad8fdf8812gidc0605f7ba9afb03855fbb0604b2fdc0b2b015e56c4c6481bf4336da2ee4d1ccf&tw=f705c75679e0eb208fdde6c159dc886fcb069c5d3bd9b16607175645e8fecab2&version=v2',
      'wf_anal'
    );

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!form.reportValidity()) return;

      var submitButton = form.querySelector('#formsubmit');
      var status = document.getElementById('ecopowerFormStatus');

      if (!submitButton || submitButton.disabled) return;

      var emailField = form.elements.namedItem('Email');
      var email = emailField ? emailField.value.trim() : '';

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (status) {
          status.hidden = false;
          status.textContent = 'Please enter a valid email address.';
        }
        if (emailField) emailField.focus();
        return;
      }

      var data = new FormData(form);

      // Keep the custom EcoPower interest selection in Zoho's
      // Description field without submitting an unknown CRM field.
      var message = String(data.get('Description') || '').trim();
      var interest = String(data.get('ecopowerInterest') || '').trim();

      var categoryField = form.querySelector('#serviceCategory');
      var category = categoryField && categoryField.selectedOptions[0] ? categoryField.selectedOptions[0].text : '';
      data.delete('ecopowerCategory');
      data.delete('ecopowerInterest');

      data.set(
        'Description',
        'Service category: ' + category + '\nRequested service: ' + interest +
        '\n\n' +
        message
      );

      submitButton.disabled = true;

      if (status) {
        status.hidden = false;
        status.textContent = 'Sending your request…';
      }

      try {
        if (
          window._wfa_track &&
          typeof window._wfa_track.wfa_submit === 'function'
        ) {
          window._wfa_track.wfa_submit(event);
        }
      } catch (err) {
        console.warn('Zoho pre-submit tracking unavailable:', err);
      }

      fetch('https://crm.zoho.com/crm/WebToLeadForm', {
        method: 'POST',
        body: data,
        cache: 'no-cache'
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error(
              'Zoho CRM returned HTTP ' + response.status
            );
          }

          var contentType =
            response.headers.get('content-type') || '';

          if (!contentType.includes('application/json')) {
            throw new Error(
              'Zoho returned a non-JSON response; submission cannot be confirmed.'
            );
          }

          return response.json();
        })
        .then(function (result) {
          var success =
            result &&
            result.actionsubmit === 'Splash Message' &&
            result.invalidCaptcha !== true &&
            result.invalidCaptcha !== 'true' &&
            result.success !== false;

          if (!success) {
            throw new Error(
              (result && (result.message || result.actionvalue)) ||
              'Zoho did not confirm a successful submission.'
            );
          }

          try {
            if (
              window._wfa_track &&
              typeof window._wfa_track.wfa_post_submit === 'function'
            ) {
              window._wfa_track.wfa_post_submit(event);
            }
          } catch (err) {
            console.warn('Zoho post-submit tracking unavailable:', err);
          }

          // Count only the existing confirmed-success response, never form contents.
          if (window.EcoPowerAnalytics) window.EcoPowerAnalytics.track("generate_lead");

          // Only close the popup after confirmed Zoho success.
          form.reset();
          populateServices(getModal());

          if (status) {
            status.hidden = true;
            status.textContent = '';
          }

          closeModal();

          showSuccessToast(
            result.actionvalue ||
            "Thank you! We've received your request and will be in touch soon."
          );
        })
        .catch(function (error) {
          console.error(
            'EcoPower Zoho lead submission failed:',
            error
          );

          // Keep popup open and preserve entered information.
          if (status) {
            status.hidden = false;
            status.textContent =
              'We could not confirm your request. ' +
              'Please try again or contact EcoPower directly.';
          }
        })
        .finally(function () {
          submitButton.disabled = false;
        });
    });
  }

  function loadModal() {
    var mount = document.getElementById(
      'contact-modal-include'
    );

    if (!mount) {
      console.error(
        'EcoPower contact modal mount point not found.'
      );
      return;
    }

    fetch(MODAL_URL)
      .then(function (response) {
        if (!response.ok) {
          throw new Error(
            'Contact modal request failed: ' +
            response.status
          );
        }

        return response.text();
      })
      .then(function (html) {
        mount.outerHTML = html;
        initializeZohoForm();
        var loadedModal = getModal();
        if (loadedModal) { var category = loadedModal.querySelector('#serviceCategory'); if(category) category.addEventListener('change',function(){populateServices(loadedModal);}); preselect(loadedModal); }

        document.dispatchEvent(
          new Event('ecopower:contact-modal-ready')
        );
      })
      .catch(function (error) {
        console.error(
          'EcoPower shared contact modal could not be loaded.',
          error
        );
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      loadModal
    );
  } else {
    loadModal();
  }
}());
