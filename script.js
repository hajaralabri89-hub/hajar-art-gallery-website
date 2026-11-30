/* ================================================
   HAJAR ART GALLERY — JAVASCRIPT
   Robust Error Handling
   Gallery System, Modals, PayPal Integration
   ================================================ */

'use strict';

/* ================================================
   GALLERY DATA
   FIX: Corrected "Unsopken" typo → "Unspoken" in
        the unspokenconnection photo filenames.
   ================================================ */
const galleries = {
    midnightbloom: {
        title: "Midnight Bloom",
        photos: [
            "Midnight Bloom.jpg",
            "Midnight Bloom1.jpg",
            "Midnight Bloom2.jpg",
            "Midnight Bloom3.jpg",
            "Midnight Bloom4.jpg"
        ]
    },
    whispersshoreline: {
        title: "Whispers of the Shoreline",
        photos: [
            "Whispers of the Shoreline1.jpeg",
            "Whispers of the Shoreline2.jpeg",
            "Whispers of the Shoreline3.jpeg",
            "Whispers of the Shoreline4.jpeg"
        ]
    },
    coastalquiet: {
        title: "Coastal Quiet",
        photos: [
            "Coastal Quiet1.jpeg",
            "Coastal Quiet2.jpeg",
            "Coastal Quiet3.jpeg",
            "Coastal Quiet4.jpeg"
        ]
    },
    bluehorizon: {
        title: "Blue Horizon",
        photos: [
            "Blue Horizon1.jpeg",
            "Blue Horizon2.jpeg",
            "Blue Horizon3.jpeg",
            "Blue Horizon4.jpeg"
        ]
    },
    quietisland: {
        title: "The Quiet Island",
        photos: [
            "The Quiet Island.jpeg",
            "The Quiet Island1.jpeg",
            "The Quiet Island2.jpeg",
            "The Quiet Island3.jpeg",
            "The Quiet Island4.jpeg"
        ]
    },
    acrossquietwater: {
        title: "Across the Quiet Water",
        photos: [
            "Across the Quiet Water.jpeg",
            "Across the Quiet Water1.jpeg",
            "Across the Quiet Water2.jpeg",
            "Across the Quiet Water3.jpeg",
            "Across the Quiet Water4.jpeg",
            "Across the Quiet Water5.jpeg",
            "Across the Quiet Water6.jpeg"
        ]
    },
    adriaticatmosphere: {
        title: "Adriatic Atmosphere",
        photos: [
            "Adriatic Atmosphere.jpeg",
            "Adriatic Atmosphere1.jpeg",
            "Adriatic Atmosphere2.jpeg",
            "Adriatic Atmosphere3.jpeg"
        ]
    },
    celestial: {
        title: "Celestial Bloom",
        photos: ["Celestial Bloom1.jpg", "Celestial Bloom2.jpg"]
    },
    quietcurrent: {
        title: "Quiet Current",
        photos: [
            "Quiet Current.jpg",
            "Quiet Current1.jpg",
            "Quiet Current2.jpg",
            "Quiet Current3.jpg",
            "Quiet Current4.jpg"
        ]
    },
    emerald: {
        title: "Emerald Lake Glow — SOLD",
        photos: ["Emerald Lake Glow.jpg", "Emerald Lake Glow1.jpg", "Emerald Lake Glow2.jpg"]
    },
    housesbluehill: {
        title: "Houses on the Blue Hill",
        photos: [
            "House on the blue hill.jpeg",
            "House on the blue hill1.jpeg",
            "House on the blue hill2.jpeg",
            "House on the blue hill3.jpeg"
        ]
    },
    littlehill: {
        title: "Little Hill, Quiet Sea",
        photos: [
            "Little Hill, Quiet Sea.jpeg",
            "Little Hill, Quiet Sea left view.jpeg",
            "Little Hill, Quiet Sea middle view.jpeg",
            "Little Hill, Quiet Sea right view.jpeg"
        ]
    },
    sunsetmosaic: {
        title: "Sunset Mosaic Hills",
        photos: [
            "Sunset Mosaic Hills.jpg",
            "Sunset Mosaic Hills1.jpeg",
            "Sunset Mosaic Hills2.jpeg",
            "Sunset Mosaic Hills3.jpeg",
            "Sunset Mosaic Hills4.jpeg"
        ]
    },
    gatheredsilence: {
        title: "Gathered Silence",
        photos: [
            "Gathered Silence.jpg",
            "Gathered Silence1.jpg",
            "Gathered Silence2.jpg",
            "Gathered Silence3.jpg",
            "Gathered Silence4.jpg"
        ]
    },
    quiethorizongrove: {
        title: "Quiet Horizon Grove",
        photos: [
            "Quiet Horizon Grove.jpg",
            "Quiet Horizon Grove1.jpg",
            "Quiet Horizon Grove2.jpg",
            "Quiet Horizon Grove3.jpg",
            "Quiet Horizon Grove4.jpg",
            "Quiet Horizon Grove5.jpg",
            "Quiet Horizon Grove6.jpg"
        ]
    },
    unspokenconnection: {
        title: "Unspoken Connection — SOLD",
        photos: [
            "Unspoken connection.jpg",
            "Unspoken connection1.jpg",   // FIX: was "Unsopken connection1.jpg"
            "Unspoken connection2.jpg",   // FIX: was "Unsopken connection2.jpg"
            "Unspoken connection3.jpg"    // FIX: was "Unsopken connection3.jpg"
        ]
    },
    postcards: {
        title: "Art Collection Postcards",
        photos: ["PostcardArtCollection1.png", "PostcardArtCollection2.png", "PostcardArtCollection3.png"]
    },
    bluehill: {
        title: "Houses on Blue Hill Postcard",
        photos: ["postcardhousesonbluehill.png", "postcardhousesonbluehill1.png"]
    },
    bookmark1: {
        title: "Velvet Roots Bookmark",
        photos: [
            "Bookmark Velvet Roots and Chromatic Forest Dream.png",
            "Bookmark Velvet Roots and Chromatic Forest Dream1.png",
            "Bookmark Velvet Roots and Chromatic Forest Dream2.png",
            "Bookmark Velvet Roots and Chromatic Forest Dream3.png",
            "Bookmark Velvet Roots and Chromatic Forest Dream4.png"
        ]
    },
    bookmark2: {
        title: "Candy Hills Bookmark",
        photos: [
            "Candy Hills Art Bookmark.png",
            "Candy Hills Art Bookmark1.png",
            "Candy Hills Art Bookmark2.png",
            "Candy Hills Art Bookmark3.png",
            "Candy Hills Art Bookmark4.png",
            "Candy Hills Art Bookmark5.png"
        ]
    },
    chromaticforest: {
        title: "Chromatic Forest Dream — SOLD",
        photos: ["Chromatic Forest Dream.jpg"]
    },
    quietrise: {
        title: "Quiet Rise — SOLD",
        photos: ["Quiet Rise.jpg"]
    }
};

/* ================================================
   GALLERY STATE
   ================================================ */
let currentGallery = null;
let currentPhotoIndex = 0;

/* ================================================
   BODY SCROLL LOCK HELPERS
   FIX: Lock body scroll when gallery modal opens to
        prevent double-scrolling on mobile.
   ================================================ */
function lockBodyScroll() {
    document.body.classList.add('modal-open');
}

function unlockBodyScroll() {
    // Only unlock if no other modals are open
    const galleryOpen  = document.getElementById('galleryModal')?.classList.contains('gallery-modal--active');
    const inquiryOpen  = document.getElementById('inquiryModal')?.style.display === 'flex';
    if (!galleryOpen && !inquiryOpen) {
        document.body.classList.remove('modal-open');
    }
}

/* ================================================
   GALLERY FUNCTIONS
   ================================================ */

/**
 * Open gallery modal with the specified gallery ID.
 * @param {string} galleryId
 */
function openGallery(galleryId) {
    try {
        if (!galleries[galleryId]) {
            console.error(`Gallery "${galleryId}" not found`);
            return;
        }

        currentGallery     = galleries[galleryId];
        currentPhotoIndex  = 0;

        const modal       = document.getElementById('galleryModal');
        const titleEl     = document.getElementById('galleryTitle');
        const totalPhotos = document.getElementById('totalPhotos');

        if (!modal || !titleEl || !totalPhotos) {
            console.error('Gallery modal elements not found');
            return;
        }

        modal.classList.add('gallery-modal--active');
        titleEl.textContent     = currentGallery.title;
        totalPhotos.textContent = currentGallery.photos.length;

        lockBodyScroll();
        updateGalleryDisplay();
    } catch (error) {
        console.error('Error opening gallery:', error);
    }
}

/**
 * Close the gallery modal.
 */
function closeGallery() {
    try {
        const modal     = document.getElementById('galleryModal');
        const mainImage = document.getElementById('galleryMainImage');

        if (modal) {
            modal.classList.remove('gallery-modal--active');
        }
        if (mainImage) {
            mainImage.classList.remove('gallery-modal__image--zoomed');
        }

        unlockBodyScroll();
    } catch (error) {
        console.error('Error closing gallery:', error);
    }
}

/**
 * Navigate to the next or previous photo.
 * @param {number} direction  1 = next, -1 = previous
 */
function changePhoto(direction) {
    try {
        if (!currentGallery) return;

        currentPhotoIndex += direction;

        // Wrap around
        if (currentPhotoIndex < 0) {
            currentPhotoIndex = currentGallery.photos.length - 1;
        } else if (currentPhotoIndex >= currentGallery.photos.length) {
            currentPhotoIndex = 0;
        }

        const mainImage = document.getElementById('galleryMainImage');
        if (mainImage) {
            mainImage.classList.remove('gallery-modal__image--zoomed');
        }

        updateGalleryDisplay();
    } catch (error) {
        console.error('Error changing photo:', error);
    }
}

/**
 * Update gallery display with the current photo.
 * FIX: Prevents layout thrashing by batching DOM reads before writes,
 *      and only rebuilds thumbnails when the gallery changes (not on
 *      every navigation step — thumbnails are updated via class toggle).
 */
let _lastRenderedGallery = null;

function updateGalleryDisplay() {
    try {
        if (!currentGallery) return;

        const mainImage          = document.getElementById('galleryMainImage');
        const currentPhotoEl     = document.getElementById('currentPhoto');
        const thumbnailsContainer = document.getElementById('galleryThumbnails');

        if (!mainImage || !currentPhotoEl || !thumbnailsContainer) {
            console.error('Gallery display elements not found');
            return;
        }

        const photoSrc = currentGallery.photos[currentPhotoIndex];

        // --- Batch DOM writes ---

        // Update main image
        mainImage.src = photoSrc;
        mainImage.alt = currentGallery.title;
        mainImage.onerror = function () {
            console.warn(`Failed to load image: ${photoSrc}`);
            this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f0f0f0" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-size="16"%3EImage not available%3C/text%3E%3C/svg%3E';
        };

        // Update counter (single write, no layout read)
        currentPhotoEl.textContent = currentPhotoIndex + 1;

        // Rebuild thumbnails only when switching galleries (avoid full re-render on every nav)
        if (_lastRenderedGallery !== currentGallery) {
            _lastRenderedGallery = currentGallery;

            // Use a DocumentFragment to avoid repeated reflows
            const fragment = document.createDocumentFragment();
            currentGallery.photos.forEach((photo, index) => {
                const thumb = document.createElement('img');
                thumb.src   = photo;
                thumb.alt   = `${currentGallery.title} — view ${index + 1}`;
                thumb.className = 'gallery-modal__thumbnail' +
                    (index === currentPhotoIndex ? ' gallery-modal__thumbnail--active' : '');
                thumb.loading = 'lazy';

                thumb.onerror = function () { this.style.display = 'none'; };
                thumb.onclick = () => {
                    currentPhotoIndex = index;
                    const mainImg = document.getElementById('galleryMainImage');
                    if (mainImg) mainImg.classList.remove('gallery-modal__image--zoomed');
                    updateGalleryDisplay();
                };

                fragment.appendChild(thumb);
            });

            thumbnailsContainer.innerHTML = '';
            thumbnailsContainer.appendChild(fragment);
        } else {
            // Gallery unchanged — just update active thumbnail class
            const thumbs = thumbnailsContainer.querySelectorAll('.gallery-modal__thumbnail');
            thumbs.forEach((thumb, index) => {
                thumb.classList.toggle('gallery-modal__thumbnail--active', index === currentPhotoIndex);
            });
        }

    } catch (error) {
        console.error('Error updating gallery display:', error);
    }
}

/**
 * Toggle zoom on main gallery image.
 */
function toggleZoom() {
    try {
        const mainImage = document.getElementById('galleryMainImage');
        if (mainImage) {
            mainImage.classList.toggle('gallery-modal__image--zoomed');
        }
    } catch (error) {
        console.error('Error toggling zoom:', error);
    }
}

/* ================================================
   ARTWORK DETAILS FUNCTIONS
   ================================================ */

/**
 * Toggle artwork details expansion.
 * @param {string} detailsId
 */
function toggleDetails(detailsId) {
    try {
        const details = document.getElementById(detailsId);
        if (!details) {
            console.error(`Details element "${detailsId}" not found`);
            return;
        }

        const isExpanding = !details.classList.contains('artwork-card__details--expanded');
        details.classList.toggle('artwork-card__details--expanded');

        // Update aria-expanded on the matching button
        const btn = document.querySelector(`[aria-controls="${detailsId}"]`);
        if (btn) btn.setAttribute('aria-expanded', isExpanding ? 'true' : 'false');

        if (isExpanding) {
            setTimeout(() => {
                const card = details.closest('.artwork-card');
                if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 150);
        }
    } catch (error) {
        console.error('Error toggling details:', error);
    }
}

/* ================================================
   INQUIRY MODAL FUNCTIONS
   ================================================ */

/**
 * Open inquiry modal for a specific artwork.
 * @param {string} artworkName
 */
function openInquiry(artworkName) {
    try {
        const modal       = document.getElementById('inquiryModal');
        const artworkInput = document.getElementById('artworkName');

        if (!modal) {
            console.error('Inquiry modal not found');
            return;
        }

        modal.style.display = 'flex';
        if (artworkInput) artworkInput.value = artworkName;

        lockBodyScroll();
    } catch (error) {
        console.error('Error opening inquiry modal:', error);
    }
}

/**
 * Close inquiry modal.
 */
function closeModal() {
    try {
        const modal = document.getElementById('inquiryModal');
        if (modal) modal.style.display = 'none';
        unlockBodyScroll();
    } catch (error) {
        console.error('Error closing modal:', error);
    }
}

/* ================================================
   PAYPAL FUNCTIONS
   ================================================ */

/**
 * Show / hide a PayPal container.
 * @param {string} containerId
 */
function showPayPal(containerId) {
    try {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error(`PayPal container "${containerId}" not found`);
            return;
        }
        container.classList.toggle('product-card__paypal-container--visible');
    } catch (error) {
        console.error('Error showing PayPal:', error);
    }
}

/* ================================================
   ORIGINAL ARTWORK — "ACQUIRE ARTWORK" CHECKOUT (redirect to PayPal)
   Price, name, quantity (1) and SOLD status are all decided by the
   server (Netlify Functions in /netlify). This code only:
     - asks /api/artworks which pieces are available / reserved / sold
     - on "Acquire Artwork": asks the server to create the PayPal order
       for that ONE artwork, then sends the customer to PayPal's own
       checkout page (no payment form is shown on this site)
     - when PayPal sends the customer back (?paypal=return&token=ORDER_ID),
       asks the server to confirm the payment; SOLD is shown only after
       the SERVER reports a completed PayPal payment
   The browser never sends a price or an artwork name — only the artwork key.
   Printed Products keep using their own hosted buttons, untouched.
   ================================================ */
function postJson(url, payload) {
    return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
            return { ok: res.ok, status: res.status, body: body };
        });
    });
}

/* Only ever follow a genuine https paypal.com address. */
function isPayPalUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' &&
            (url.hostname === 'paypal.com' || url.hostname.slice(-11) === '.paypal.com');
    } catch (e) {
        return false;
    }
}

function redirectToPayPal(url) {
    window.location.assign(url);
}

function showArtworkMessage(key, text) {
    const box = document.getElementById('paypal-art-' + key);
    if (!box) return;
    let msg = document.getElementById('paypal-art-message-' + key);
    if (!msg) {
        msg = document.createElement('p');
        msg.id = 'paypal-art-message-' + key;
        msg.className = 'product-card__paypal-text';
        msg.setAttribute('role', 'status');
        box.insertBefore(msg, box.firstChild);
    }
    msg.textContent = text;
    box.classList.add('product-card__paypal-container--visible');
}

/* A notice at the top of the page, used when the customer comes back from PayPal. */
function showCheckoutNotice(text) {
    const main = document.querySelector('main');
    if (!main) return;
    let box = document.getElementById('checkout-return-notice');
    if (!box) {
        box = document.createElement('div');
        box.id = 'checkout-return-notice';
        box.className = 'product-card__paypal-container product-card__paypal-container--visible';
        box.style.width = 'calc(100% - 2rem)';
        box.style.maxWidth = '720px';
        box.style.margin = '1.5rem auto';
        box.setAttribute('role', 'status');
        const p = document.createElement('p');
        p.className = 'product-card__paypal-text';
        box.appendChild(p);
        main.insertBefore(box, main.firstChild);
    }
    box.firstChild.textContent = text;
    if (typeof box.scrollIntoView === 'function') box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* state: 'available' | 'reserved' | 'sold'
   available     -> the Acquire Artwork button is shown
   sold/reserved -> the button stays hidden and a SOLD / Reserved label is shown instead */
function setArtworkState(key, state, keepBoxOpen) {
    const btn = document.querySelector('[data-artwork="' + key + '"]');
    if (!btn) return;
    const box = document.getElementById('paypal-art-' + key);
    let label = document.getElementById('artwork-availability-' + key);

    if (state === 'available') {
        if (label) label.remove();
        btn.hidden = false;
        return;
    }

    btn.hidden = true;
    btn.disabled = true;
    btn.removeAttribute('onclick');
    if (!label) {
        label = document.createElement('div');
        label.id = 'artwork-availability-' + key;
        label.className = 'artwork-card__availability';
        label.setAttribute('role', 'status');
        btn.parentNode.insertBefore(label, btn.nextSibling);
    }
    label.textContent = state === 'sold' ? 'SOLD' : 'Reserved';
    if (box && !keepBoxOpen) box.classList.remove('product-card__paypal-container--visible');
}

function initializeOriginalArtworkCheckout() {
    return fetch('/api/artworks', { cache: 'no-store' })
        .then(function (res) {
            if (!res.ok) throw new Error('artworks API returned ' + res.status);
            return res.json();
        })
        .then(function (data) {
            const states = data.artworks || {};
            if (!data.paymentsReady) {
                console.warn('Acquire Artwork is off: the server reports payments are not configured.');
            }
            document.querySelectorAll('[data-artwork]').forEach(function (btn) {
                const key = btn.getAttribute('data-artwork');
                if (states[key] === 'sold' || states[key] === 'reserved') {
                    setArtworkState(key, states[key]);          // SOLD / Reserved always shown
                } else if (states[key] === 'available' && data.paymentsReady) {
                    setArtworkState(key, 'available');          // button only when payment can really work
                }
            });
        })
        .catch(function (err) {
            console.error('Acquire Artwork buttons stay hidden:', err);
        });
}

/* "Acquire Artwork" clicked: server creates the order, customer is sent to PayPal. */
function acquireArtwork(key) {
    const btn = document.querySelector('[data-artwork="' + key + '"]');
    if (!btn || btn.disabled) return;
    btn.disabled = true;   // no double clicks
    showArtworkMessage(key, 'Taking you to PayPal to complete your acquisition…');

    postJson('/api/paypal/create-order', { artwork: key }).then(function (r) {
        const url = r.body && r.body.approveUrl;
        if (r.ok && r.body.id && isPayPalUrl(url)) {
            redirectToPayPal(url);
            return;
        }
        if (r.body && (r.body.error === 'sold' || r.body.error === 'reserved')) {
            setArtworkState(key, r.body.error, true);
        } else {
            btn.disabled = false;
        }
        showArtworkMessage(key, (r.body && r.body.message) || 'We could not start the checkout. Please try again.');
    }).catch(function () {
        btn.disabled = false;
        showArtworkMessage(key, 'We could not reach the server. Please try again in a moment.');
    });
}

/* Customer returns from PayPal: ?paypal=return&token=<ORDER_ID>  or  ?paypal=cancel */
function handlePayPalReturn() {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('paypal');
    if (mode !== 'return' && mode !== 'cancel') return Promise.resolve();

    const token = params.get('token') || '';

    function cleanUrl() {
        ['paypal', 'token', 'PayerID'].forEach(function (name) { params.delete(name); });
        const rest = params.toString();
        window.history.replaceState(null, '', window.location.pathname + (rest ? '?' + rest : '') + window.location.hash);
    }

    if (mode === 'cancel') {
        cleanUrl();
        showCheckoutNotice('Checkout cancelled — you have not been charged. The artwork is still available.');
        return Promise.resolve();
    }

    if (!/^[A-Za-z0-9_-]{5,64}$/.test(token)) {
        cleanUrl();
        return Promise.resolve();
    }

    showCheckoutNotice('Confirming your payment with PayPal…');
    return postJson('/api/paypal/capture-order', { orderID: token }).then(function (r) {
        const body = r.body || {};
        if (r.ok && body.status === 'COMPLETED') {
            showCheckoutNotice('Thank you — your payment for ' + (body.artworkName || 'this artwork') +
                ' is confirmed and the artwork is yours. We will be in touch shortly about delivery.');
        } else if (r.ok && body.status === 'PENDING') {
            showCheckoutNotice(body.message || 'Your payment is pending confirmation from PayPal.');
        } else {
            showCheckoutNotice(body.message || 'Something went wrong with the payment. Please check your PayPal account before trying again, or contact us.');
        }
    }).catch(function () {
        showCheckoutNotice('We could not confirm your payment. Please do not pay again — check your PayPal account or contact us.');
    }).then(cleanUrl);
}

/* Coming back with the browser's Back button from PayPal: make the buttons usable again. */
window.addEventListener('pageshow', function (event) {
    if (!event.persisted) return;
    document.querySelectorAll('.artwork-card__acquire-btn').forEach(function (btn) {
        if (!btn.hidden && btn.getAttribute('onclick')) btn.disabled = false;
    });
    initializeOriginalArtworkCheckout();
});

/* ================================================
   PAYPAL INITIALIZATION
   ================================================ */
function initializePayPal() {
    if (typeof paypal === 'undefined') {
        console.warn('PayPal SDK not loaded. Buy buttons will not work.');
        return;
    }

    const buttons = [
        { containerId: 'paypal-container-UU98YLYC4VWEQ', hostedButtonId: 'UU98YLYC4VWEQ' },
        { containerId: 'paypal-container-JFLZR7HDL4QEE', hostedButtonId: 'JFLZR7HDL4QEE' },
        { containerId: 'paypal-container-JDCUGJP5UXL92', hostedButtonId: 'JDCUGJP5UXL92' },
        { containerId: 'paypal-container-4UN88NDECRJDG', hostedButtonId: '4UN88NDECRJDG' },
    ];

    buttons.forEach(({ containerId, hostedButtonId }) => {
        try {
            const container = document.getElementById(containerId);
            if (container) {
                paypal.HostedButtons({ hostedButtonId }).render(`#${containerId}`);
            }
        } catch (err) {
            console.error(`Error rendering PayPal button ${hostedButtonId}:`, err);
        }
    });
}

/* ================================================
   KEYBOARD NAVIGATION
   ================================================ */
function initializeKeyboardNav() {
    try {
        document.addEventListener('keydown', function (e) {
            const galleryModal  = document.getElementById('galleryModal');
            const inquiryModal  = document.getElementById('inquiryModal');
            const galleryOpen   = galleryModal?.classList.contains('gallery-modal--active');
            const inquiryOpen   = inquiryModal?.style.display === 'flex';

            if (galleryOpen) {
                switch (e.key) {
                    case 'Escape':    closeGallery();    break;
                    case 'ArrowLeft': changePhoto(-1);   break;
                    case 'ArrowRight':changePhoto(1);    break;
                }
            } else if (inquiryOpen && e.key === 'Escape') {
                closeModal();
            }
        });
    } catch (error) {
        console.error('Error initializing keyboard navigation:', error);
    }
}

/* ================================================
   MODAL BACKGROUND CLICK HANDLER
   ================================================ */
function initializeModalClickHandler() {
    try {
        document.addEventListener('click', function (event) {
            const galleryModal = document.getElementById('galleryModal');
            const inquiryModal = document.getElementById('inquiryModal');

            // Close gallery when clicking the dark overlay (not inner content)
            if (event.target === galleryModal) {
                closeGallery();
            }

            // Close inquiry when clicking outside modal content
            if (event.target === inquiryModal) {
                closeModal();
            }
        });
    } catch (error) {
        console.error('Error initializing modal click handler:', error);
    }
}

/* ================================================
   IMAGE ERROR HANDLING
   ================================================ */
function initializeImageErrorHandling() {
    try {
        document.querySelectorAll('img').forEach(img => {
            img.addEventListener('error', function () {
                if (!this.dataset.errorHandled) {
                    this.dataset.errorHandled = 'true';
                    console.warn(`Failed to load image: ${this.src}`);
                    this.style.opacity = '0.4';
                    this.alt = this.alt || 'Image not available';
                }
            });
        });
    } catch (error) {
        console.error('Error initializing image error handling:', error);
    }
}

/* ================================================
   INITIALIZATION
   ================================================ */
document.addEventListener('DOMContentLoaded', function () {
    console.log('Hajar Art Gallery — Initializing...');

    try {
        initializeKeyboardNav();
        initializeModalClickHandler();
        initializeImageErrorHandling();

        if (typeof paypal !== 'undefined') {
            initializePayPal();
        } else {
            window.addEventListener('load', initializePayPal);
        }

        handlePayPalReturn().then(initializeOriginalArtworkCheckout);   // Original Artwork (server-backed)

        console.log('Hajar Art Gallery — Ready!');
    } catch (error) {
        console.error('Initialization error:', error);
    }
});

/* ================================================
   GLOBAL EXPORTS
   Required for inline onclick handlers in HTML
   ================================================ */
window.openGallery   = openGallery;
window.closeGallery  = closeGallery;
window.changePhoto   = changePhoto;
window.toggleZoom    = toggleZoom;
window.toggleDetails = toggleDetails;
window.openInquiry   = openInquiry;
window.closeModal    = closeModal;
window.showPayPal    = showPayPal;
window.acquireArtwork = acquireArtwork;
