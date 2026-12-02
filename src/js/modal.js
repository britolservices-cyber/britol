/* ════════════════════════════════════════════════════════
   BRITOL GROUP — Scheduling Modal Logic
   ════════════════════════════════════════════════════════ */

/* ── Scope of works data (from PDF quote sheets) ── */
const SM_SCOPES = {
  office: [
    'Entrance (36 sqm) — spot-clean glass doors, mop & vacuum floors, dust skirtings',
    'Reception (12 sqm) — dust desks & monitors, empty bins, sanitise switches',
    'Offices ×4 (Director / Kim / Anthony / Joe) — vacuum, empty bins, wipe surfaces',
    'Boardroom (30 sqm) — clean table & chairs, remove rubbish, vacuum',
    'Hallway (10 sqm) — vacuum & mop, dust surfaces',
    'Kitchenette (4 sqm) — clean appliances, wipe benches, mop & vacuum',
    'Bathrooms — full sanitisation (toilets, basins, mirrors), replenish consumables',
    'Kitchen (12 sqm) — clean appliances, wipe sinks & taps, mop',
    'Change rooms (6 sqm) — vacuum & mop',
    'Filing room (8 sqm) — vacuum floors, dust surfaces'
  ],
  bodycorp: [
    'Building entrance / lobby (36 sqm) — mop floors, spot-clean glass, vacuum',
    'Reception / lobby area (12 sqm) — dust furniture, empty bins, sanitise intercoms',
    'Corridors & hallways (10 sqm) — vacuum carpets / mop hard floors',
    'Lift area & common access points — clean doors & buttons, sanitise surfaces',
    'Common kitchen / kitchenette (4 sqm) — clean appliances, wipe benches, mop',
    'Shared bathrooms & amenities — full sanitisation, replenish consumables',
    'Waste & bin areas — empty bins, clean surrounds, deodorise',
    'Stairwells & emergency exits — sweep & mop stairs, dust handrails'
  ],
  medical: [
    'Consultation rooms — full sanitisation every clean',
    'Waiting area — vacuum, wipe surfaces, empty bins',
    'Reception — high-touch surface disinfection, sanitise phones & keyboards',
    'Bathrooms — clinical-grade full sanitisation',
    'Corridors & common areas — vacuum & mop',
    'Staff kitchen / tea room — appliances, benches, mop'
  ],
  restaurant: [
    'Kitchen & food prep areas — full clean & sanitisation',
    'Dining area — tables, chairs, floor clean',
    'Bar & counter surfaces — wipe & sanitise',
    'Bathrooms — full sanitisation, replenish consumables',
    'Entry & common areas — vacuum & mop',
    'Waste & bin areas — empty bins, deodorise'
  ],
  carpet: [
    'Pre-inspection & stain identification',
    'Deep steam or dry extraction cleaning',
    'Edge & corner extraction',
    'Post-clean deodorising & drying advice'
  ],
  childcare: [
    'Play areas — child-safe product clean & sanitise',
    'Toilets & nappy change stations — full sanitisation',
    'Kitchen / food prep area — appliances, benches, mop',
    'Entry & corridors — vacuum & mop',
    'Staff rooms & offices — dust, vacuum, empty bins'
  ],
  gardening: [
    'Lawn Mowing & Edging — front/back yards, whipper snipping, clipping removal or mulching',
    'Lawn Health & Care — fertilising, weed control, aeration, top dressing & overseeding, turf installation',
    'Garden Bed Maintenance — weeding garden beds & pathways, mulch application',
    'Pruning & Shaping — pruning shrubs & small trees, hedge trimming & bush shaping',
    'Planting Services — planting flowers, shrubs, and vegetables'
  ],
  solar: [
    'Pre-clean panel & roof safety inspection',
    'Thorough removal of dust, dirt, pollen & bird droppings',
    'Streak-free eco-friendly rinse to maximise sunlight exposure',
    'Post-clean visual check for panel efficiency & surface condition'
  ],
  gutter: [
    'Removal of accumulated leaves, dirt, sticks & roof debris',
    'Full gutter channel & downpipe clearing to prevent blockages',
    'Flush & flow check to protect against rainwater overflow & leaks',
    'Residential, commercial, office & warehouse gutter maintenance'
  ],
  birdproofing: [
    'Roof & solar array perimeter assessment for nesting & entry points',
    'Safe removal of existing bird debris & droppings beneath panels',
    'Heavy-duty UV-stabilised solar bird proofing net / mesh installation',
    'Non-invasive clip fastening that protects roof & panel warranties'
  ]
};

const SM_LABELS = {
  office: 'Office Cleaning',
  bodycorp: 'Body Corporate & Strata',
  medical: 'Medical Centre',
  restaurant: 'Restaurant / Café',
  carpet: 'Carpet Cleaning',
  childcare: 'Childcare Centre',
  gardening: 'Lawn Care & Garden Maintenance',
  solar: 'Solar Panel Cleaning',
  gutter: 'Gutter Cleaning',
  birdproofing: 'Solar Bird Proofing Net Installation'
};

let smSelected = 'office';

function initModal() {
  document.addEventListener('DOMContentLoaded', () => {
    /* ── Render scope list ── */
    function smRenderScope(svc) {
      document.getElementById('smScopeList').innerHTML =
        SM_SCOPES[svc].map(s => '✓ ' + s).join('<br>');
    }
    smRenderScope(smSelected);

    /* ── Service card click handler ── */
    document.querySelectorAll('.sm-svc-card').forEach(function(card) {
      card.addEventListener('click', function() {
        document.querySelectorAll('.sm-svc-card').forEach(function(c) {
          c.classList.remove('selected');
        });
        card.classList.add('selected');
        smSelected = card.dataset.svc;
        smRenderScope(smSelected);
      });
    });

    /* ── Step navigation ── */
    window.smGoStep = function(n) {
      for (var i = 1; i <= 5; i++) {
        var panel = document.getElementById('smStep' + i);
        var tab = document.getElementById('smTab' + i);
        if (panel) panel.classList.toggle('active', i === n);
        if (tab) tab.classList.toggle('active', i === n);
      }
      if (n === 4) smBuildSummary();
      document.getElementById('schedulingModal').scrollTop = 0;
    };

    /* ── Build confirmation summary ── */
    window.smBuildSummary = function() {
      var freq = document.getElementById('smFreq');
      var days = document.getElementById('smDays');
      var date = document.getElementById('smStartDate').value || 'TBC';
      var time = document.getElementById('smTime');
      var name = document.getElementById('smName').value || '—';
      var phone = document.getElementById('smPhone').value || '—';
      var email = document.getElementById('smEmail').value || '—';
      var addr = document.getElementById('smAddress').value || '—';

      var rows = [
        ['Service', SM_LABELS[smSelected]],
        ['Frequency', freq.options[freq.selectedIndex].text],
        ['Days', days.options[days.selectedIndex].text],
        ['Start date', date],
        ['Time', time.options[time.selectedIndex].text],
        ['Name', name],
        ['Phone', phone],
        ['Email', email],
        ['Address', addr]
      ];

      document.getElementById('smSummary').innerHTML = rows.map(function(r) {
        return '<div class="sm-summary-row">' +
               '<span>' + r[0] + '</span>' +
               '<span>' + r[1] + '</span>' +
               '</div>';
      }).join('');
    };

    /* ── Submit ── */
    window.smSubmit = function() {
      var freq  = document.getElementById('smFreq');
      var days  = document.getElementById('smDays');
      var time  = document.getElementById('smTime');

      var name  = document.getElementById('smName').value.trim();
      var phone = document.getElementById('smPhone').value.trim();
      var email = document.getElementById('smEmail').value.trim();

      if (!name || !phone || !email) {
        alert('Please fill in your Name, Phone, and Email in Step 3 before submitting.');
        window.smGoStep(3);
        return;
      }

      var serviceName = SM_LABELS[smSelected] || smSelected || 'Cleaning Service';
      var freqText = freq && freq.options[freq.selectedIndex] ? freq.options[freq.selectedIndex].text : '';
      var daysText = days && days.options[days.selectedIndex] ? days.options[days.selectedIndex].text : '';
      var startDate = document.getElementById('smStartDate').value || 'To be confirmed';
      var timeText = time && time.options[time.selectedIndex] ? time.options[time.selectedIndex].text : '';
      var address = document.getElementById('smAddress').value.trim() || 'Not specified';
      var notes = document.getElementById('smNotes').value.trim() || 'None';

      var whatsappNumber = '61468622786';
      var waMessage = `Hello Britol Group,\n\nI would like to request a free quote / schedule a cleaning (South East Melbourne):\n\n` +
        `• Service: ${serviceName}\n` +
        `• Frequency: ${freqText}\n` +
        `• Preferred Days: ${daysText}\n` +
        `• Start Date: ${startDate}\n` +
        `• Preferred Time: ${timeText}\n` +
        `• Full Name: ${name}\n` +
        `• Phone: ${phone}\n` +
        `• Email: ${email}\n` +
        `• Site Address: ${address}\n` +
        `• Notes: ${notes}`;

      var whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waMessage)}`;
      window.open(whatsappUrl, '_blank');
      window.smGoStep(5);
    };

    /* ── Open / Close modal ── */
    window.openSchedulingModal = function(preselectSvc) {
      if (preselectSvc && SM_SCOPES[preselectSvc]) {
        smSelected = preselectSvc;
        document.querySelectorAll('.sm-svc-card').forEach(function(c) {
          c.classList.toggle('selected', c.dataset.svc === preselectSvc);
        });
        smRenderScope(preselectSvc);
      }
      window.smGoStep(1);
      document.getElementById('schedulingModalOverlay').classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    window.closeSchedulingModal = function() {
      document.getElementById('schedulingModalOverlay').classList.remove('open');
      document.body.style.overflow = '';
    };

    /* Close on backdrop click */
    var overlay = document.getElementById('schedulingModalOverlay');
    if (overlay) {
      overlay.addEventListener('click', function(e) {
        if (e.target === this) window.closeSchedulingModal();
      });
    }

    /* Close on Escape key */
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') window.closeSchedulingModal();
    });
  });
}

initModal();
