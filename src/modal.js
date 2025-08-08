import './modal.css'
window.Flickerlessly = window.Flickerlessly || {}, function (t) { 
    "use strict"; 
    var i = function (t, n, a, o) { 
        var i = "atNodeInserted" + t, r = [], e = ["", "-moz-", "-webkit-", "-ms-", "-o-"]; 
        e.forEach(function (t, e) { 
            r.push("@" + t + "keyframes " + i + " {from {opacity:0.99} to {opacity:1}}") 
        }), r.push(n + "{"), e.forEach(function (t, e) { 
            r.push(t + "animation-duration:0.001s;" + t + "animation-name:" + i + ";") 
        }), r.push("}"); 
        var s = document.getElementsByTagName("head")[0]; 
        if (s) { 
            var c = document.createElement("style"); 
            c.setAttribute("type", "text/css"), c.styleSheet ? c.styleSheet.cssText = r.join("\n") : c.appendChild(document.createTextNode(r.join("\n"))), s.insertBefore(c, s.firstChild) 
        } 
        var l = function (t) { 
            if (t.animationName === i && "object" == typeof t.target) { 
                var e = !0 === o || !1 === o && null === t.target.getAttribute("data-flk-success"); 
                u("('" + n + "') ready! Execute: " + e, t.target), "function" == typeof a && e ? (t.target.setAttribute("data-flk-success", i), a(t.target, u)) : u("Won't Callback", e, a) 
            } 
        };
        ["animationstart", "MSAnimationStart", "webkitAnimationStart"].forEach(function (t, e) { 
            document.addEventListener(t, l, !1) 
        }) 
    }, 
    u = function () { 
        Array.prototype.unshift.call(arguments, "FLK:"), console.info.apply(this, arguments) 
    }, 
    r = Math.floor(1e3 * Math.random() + 1); 
    t.onReady = function () { 
        for (var t = 0; t < arguments.length; t++) { 
            var e = arguments[t], n = e.selector, a = e.success || null, o = e.persist || !1; 
            i(r++, n, a, o) 
        } 
    } 
}(Flickerlessly); 

Flickerlessly.onReady(
    {
        selector: 'prism-button[data-testid="footer-button"] button[aria-label="Add to plan"], button[aria-label="Add to plan"], [data-testid="footer-button"] button, prism-button[data-testid="footer-button"] button',
        persist: true,
        success: function (el, log) {
            try {
                log('Add to Plan button detected, initializing Xfinity Modal...');
                initializeXfinityModal();
            } catch (e) {
                console.log('Xfinity Modal Error:', e);
            }
        }
    },
    {
        selector: 'button[data-testid="multi-fcc-line-toggles-sub-button"], [data-testid="multi-fcc-line-toggles-sub-button"], button[data-component-id="minus-icon"]',
        persist: true,
        success: function (el, log) {
            try {
                log('Decrease button detected, attaching listener...');
                attachDecreaseListener(el);
            } catch (e) {
                console.log('Decrease button listener error:', e);
            }
        }
    },
    // Watch for pb-unlimited minus button
    {
        selector: 'button[data-testid="pb-unlimited-sub-button"]',
        persist: true,
        success: function (el, log) {
            try {
                log('PB Unlimited minus button detected, attaching listener...');
                attachPBUnlimitedListener(el);
            } catch (e) {
                console.log('PB Unlimited listener error:', e);
            }
        }
    }
);

// Main Xfinity Modal functionality
function initializeXfinityModal() {
    console.log('XFINITY MODAL: Initializing...');
    
    // Global variables
    let modalVisible = false;
    let mobileLineQuantity = 1;
    
    // Enhanced logging function
    function logWithPrefix(message, ...args) {
        console.log(`XFINITY MODAL: ${message}`, ...args);
    }
    
    // Show modal
    function showModal() {
        logWithPrefix('SHOWING MODAL');
        const modal = document.getElementById('xfinityModalOverlayTest');
        if (modal) {
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';
            modalVisible = true;
            document.body.style.overflow = 'hidden';
            logWithPrefix('Modal displayed successfully');
        } else {
            logWithPrefix('Modal overlay not found');
        }
    }
    
    // Close modal
    function closeModal() {
        logWithPrefix('CLOSING MODAL');
        const modal = document.getElementById('xfinityModalOverlayTest');
        if (modal) {
            modal.style.display = 'none';
            modalVisible = false;
            document.body.style.overflow = 'auto';
            logWithPrefix('Modal closed successfully');
        } else {
            logWithPrefix('Modal overlay not found for closing');
        }
    }
    
    // Add mobile line action
    function addMobileLine() {
        logWithPrefix('📱 ADD MOBILE LINE CLICKED');
        closeModal();
        
        const mobileDrawerTrigger = document.querySelector('[data-testid="MOBILE-lob-drawer-trigger"]');
        if (mobileDrawerTrigger) {
            mobileDrawerTrigger.click();
            logWithPrefix(' Mobile drawer triggered');
        } else {
            logWithPrefix('Mobile drawer trigger not found');
        }
    }
    
    // Continue internet only
    function continueInternetOnly() {
        logWithPrefix(' CONTINUE INTERNET ONLY CLICKED');
        closeModal();
    }
    
    // Check mobile line quantity
    function checkMobileLineQuantity() {
        logWithPrefix('Checking mobile line quantity...');
        
        // Multiple selectors to try
        const selectors = [
            'button[data-testid="multi-fcc-line-toggles-sub-button"] span.sr-only',
            'button[data-testid="multi-fcc-line-toggles-sub-button"] span[class*="sr-only"]',
            'button[data-testid="multi-fcc-line-toggles-sub-button"] span[aria-hidden="true"]'
        ];
        
        for (let selector of selectors) {
            const mobileLineSpan = document.querySelector(selector);
            if (mobileLineSpan) {
                const text = mobileLineSpan.textContent || mobileLineSpan.innerText;
                logWithPrefix(`Found quantity text: "${text}"`);
                
                const match = text.match(/Decrease\s+(\d+)\s+mobile line/);
                if (match) {
                    mobileLineQuantity = parseInt(match[1]);
                    logWithPrefix(`Mobile line quantity detected: ${mobileLineQuantity}`);
                    return mobileLineQuantity;
                }
            }
        }
        
        logWithPrefix(`Could not detect quantity, using current: ${mobileLineQuantity}`);
        return mobileLineQuantity;
    }
    
    // Close existing modal if open
    function closeExistingModal() {
        logWithPrefix('Checking for existing modal to close...');
        
        // Multiple selectors to try for the close button
        const closeButtonSelectors = [
            'button[data-testid="close-modal"]',
            'button[aria-label="clickable close modal"]',
            'prism-icon[name="close"] button',
            '.ReactModal__Content button[aria-label*="close"]',
            '.ReactModal__Content prism-icon[name="close"]'
        ];
        
        for (let selector of closeButtonSelectors) {
            const closeButton = document.querySelector(selector);
            if (closeButton) {
                logWithPrefix(`Found existing modal close button with selector: ${selector}`);
                closeButton.click();
                logWithPrefix('Existing modal closed');
                return true;
            }
        }
        
        // Try to find and close modal by overlay click
        const modalOverlays = [
            '.ReactModal__Overlay',
            '[data-testid="multiFccModal"]',
            '[role="dialog"]'
        ];
        
        for (let selector of modalOverlays) {
            const overlay = document.querySelector(selector);
            if (overlay && overlay.style.display !== 'none') {
                logWithPrefix(`Found existing modal overlay with selector: ${selector}`);
                // Try to find close button within the modal
                const internalCloseBtn = overlay.querySelector('button[aria-label*="close"], prism-icon[name="close"], [data-testid="close-modal"]');
                if (internalCloseBtn) {
                    internalCloseBtn.click();
                    logWithPrefix('Closed existing modal using internal close button');
                    return true;
                }
            }
        }
        
        logWithPrefix('No existing modal found to close');
        return false;
    }

    // Handle Add to Plan button click
    function handleAddToPlanClick(event) {
        logWithPrefix('ADD TO PLAN BUTTON CLICKED');
        
        const currentQuantity = checkMobileLineQuantity();
        logWithPrefix(`Current mobile line quantity: ${currentQuantity}`);
        
        if (currentQuantity === 0) {
            logWithPrefix('QUANTITY IS 0 - PREVENTING DEFAULT AND SHOWING MODAL');
            event.preventDefault();
            event.stopPropagation();
            
            // Close any existing modal first
            closeExistingModal();
            
            // Small delay to ensure existing modal is closed before showing new one
            setTimeout(() => {
                showModal();
            }, 100);
            
            return false;
        } else {
            logWithPrefix(`Quantity is ${currentQuantity} - allowing normal behavior`);
        }
        
        return true;
    }
    
    // Attach event listeners to Add to Plan button
    function attachAddToPlanListener() {
        const addToPlanSelectors = [
            'prism-button[data-testid="footer-button"] button[aria-label="Add to plan"]',
            'button[aria-label="Add to plan"]',
            '[data-testid="footer-button"] button',
            'prism-button[data-testid="footer-button"] button'
        ];
        
        let addToPlanButton = null;
        for (let selector of addToPlanSelectors) {
            addToPlanButton = document.querySelector(selector);
            if (addToPlanButton) {
                logWithPrefix(`Found Add to Plan button with selector: ${selector}`);
                break;
            }
        }
        
        if (addToPlanButton && !addToPlanButton.hasAttribute('data-xfinity-listener')) {
            addToPlanButton.addEventListener('click', handleAddToPlanClick, true);
            addToPlanButton.setAttribute('data-xfinity-listener', 'true');
            logWithPrefix('Add to Plan button listener attached');
        }
    }
    
    // Global event listeners
    function attachGlobalListeners() {
        // Click outside to close
        document.addEventListener('click', (e) => {
            const modal = document.getElementById('xfinityModalTest');
            const overlay = document.getElementById('xfinityModalOverlayTest');
            
            if (modalVisible && e.target === overlay && modal && !modal.contains(e.target)) {
                logWithPrefix('Clicked outside modal - closing');
                closeModal();
            }
        });
        
        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalVisible) {
                logWithPrefix('Escape key pressed - closing modal');
                closeModal();
            }
        });
        
        logWithPrefix('Global event listeners attached');
    }
    
    // Expose global functions
    window.showXfinityModal = showModal;
    window.closeXfinityModal = closeModal;
    window.addMobileLineXfinity = addMobileLine;
    window.continueInternetOnlyXfinity = continueInternetOnly;
    window.checkXfinityQuantity = checkMobileLineQuantity;
    
    // Initialize
    attachGlobalListeners();
    attachAddToPlanListener();
    checkMobileLineQuantity();
    
    logWithPrefix('XFINITY MODAL INITIALIZATION COMPLETE');
}

// Separate function for decrease button listener
function attachDecreaseListener(decreaseButton) {
    if (decreaseButton && !decreaseButton.hasAttribute('data-xfinity-listener')) {
        decreaseButton.addEventListener('click', function handleDecreaseClick(event) {
            console.log('XFINITY MODAL: DECREASE BUTTON CLICKED');
            
            // Check quantity after a delay to allow DOM update
            setTimeout(() => {
                const selectors = [
                    'button[data-testid="multi-fcc-line-toggles-sub-button"] span.sr-only',
                    'button[data-testid="multi-fcc-line-toggles-sub-button"] span[class*="sr-only"]',
                    'button[data-testid="multi-fcc-line-toggles-sub-button"] span[aria-hidden="true"]'
                ];
                
                for (let selector of selectors) {
                    const mobileLineSpan = document.querySelector(selector);
                    if (mobileLineSpan) {
                        const text = mobileLineSpan.textContent || mobileLineSpan.innerText;
                        const match = text.match(/Decrease\s+(\d+)\s+mobile line/);
                        if (match) {
                            const afterQuantity = parseInt(match[1]);
                            console.log(`XFINITY MODAL: Quantity after decrease: ${afterQuantity}`);
                            
                            if (afterQuantity === 0) {
                                console.log('XFINITY MODAL: 🚨 QUANTITY REACHED 0! Next Add to Plan click will show modal.');
                            }
                            break;
                        }
                    }
                }
            }, 200);
        }, true);
        
        decreaseButton.setAttribute('data-xfinity-listener', 'true');
        console.log('XFINITY MODAL: Decrease button listener attached');
    }
}

// Separate function for pb-unlimited listener
function attachPBUnlimitedListener(minusBtn) {
    if (minusBtn && !minusBtn.hasAttribute('data-modal-listener-attached')) {
        minusBtn.setAttribute('data-modal-listener-attached', 'true');

        minusBtn.addEventListener('click', function (e) {
            // Navigate to quantity span: button → parent → quantity span (next sibling)
            const parentDiv = minusBtn.parentElement;
            if (!parentDiv) return;

            const qtySpan = parentDiv.querySelector('span:not([aria-hidden])'); // Find visible quantity span

            if (!qtySpan) return;

            const qty = parseInt(qtySpan.textContent.trim(), 10);
            if (isNaN(qty)) return;

            if (qty === 1) {
                // After this click, it will become 0
                e.preventDefault();
                e.stopPropagation();

                console.log('XFINITY MODAL: Quantity will be 0 — opening modal');
                setTimeout(() => {
                    if (window.showXfinityModal) {
                        window.showXfinityModal();
                    }
                }, 100); 
            }
        }, true);
        
        console.log('XFINITY MODAL: PB Unlimited minus button listener attached');
    }
}