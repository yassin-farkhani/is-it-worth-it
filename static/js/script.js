// obtenemos referencias a los elementos del DOM
const hourlyRateInput = document.getElementById('hourlyRate');
const itemPriceInput = document.getElementById('itemPrice');
const resultSection = document.getElementById('resultSection');
const emptyState = document.getElementById('emptyState');
const mainDisplay = document.getElementById('mainDisplay');
const breakdown = document.getElementById('breakdown');

// agregamos event listeners para recalcular cada vez que el usuario cambie los inputs
hourlyRateInput.addEventListener('input', calculateAndDisplay);
itemPriceInput.addEventListener('input', calculateAndDisplay);

function calculateTime(hourlyRate, itemPrice) {
    const rate = parseFloat(hourlyRate);
    const price = parseFloat(itemPrice);
    
    if (!rate || !price || rate <= 0 || price <= 0) {
        return null;
    }

    const hours = price / rate;
    const days = hours / 8; // asumimos una jornada laboral de 8 horas
    const weeks = days / 5; // asumimos 5 días laborales por semana
    const months = weeks / 4; // aproximacion

    return { hours, days, weeks, months };
}

function formatTime(value, unit) {
    const rounded = value.toFixed(1);
    return `${rounded} ${unit}${value !== 1 ? 's' : ''}`;
}

function getMainDisplay(result) {
    if (!result) return null;

    if (result.hours < 1) {
        return formatTime(result.hours * 60, 'minute');
    } else if (result.hours < 8) {
        return formatTime(result.hours, 'hour');
    } else if (result.days < 5) {
        return formatTime(result.days, 'day');
    } else if (result.weeks < 4) {
        return formatTime(result.weeks, 'week');
    } else {
        return formatTime(result.months, 'month');
    }
}

function createBreakdownCard(value, unit) {
    return `
        <div class="breakdown-card">
            <p class="breakdown-value">${value.toFixed(1)}</p>
            <p class="breakdown-unit">${unit}</p>
        </div>
    `;
}

function calculateAndDisplay() {
    const hourlyRate = hourlyRateInput.value;
    const itemPrice = itemPriceInput.value;
    
    const result = calculateTime(hourlyRate, itemPrice);
    
    if (result) {
        resultSection.classList.remove('hidden');
        emptyState.classList.add('hidden');
        
        mainDisplay.textContent = getMainDisplay(result);
        
        let breakdownHTML = '';
        
        if (result.hours >= 1) {
            breakdownHTML += createBreakdownCard(result.hours, 'hours');
        }
        if (result.days >= 1) {
            breakdownHTML += createBreakdownCard(result.days, 'days');
        }
        if (result.weeks >= 1) {
            breakdownHTML += createBreakdownCard(result.weeks, 'weeks');
        }
        
        breakdown.innerHTML = breakdownHTML;
    } else {
        resultSection.classList.add('hidden');
        emptyState.classList.remove('hidden');
    }
}

calculateAndDisplay();
