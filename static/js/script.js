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
    const months = weeks / (52 / 12); // average weeks per month

    return { hours, days, weeks, months };
}

// compare rounded values so the unit always matches the number shown
function roundToTenth(value) {
    return Number(value.toFixed(1));
}

function pluralize(value, unit) {
    return roundToTenth(value) === 1 ? unit : `${unit}s`;
}

function formatTime(value, unit) {
    return `${value.toFixed(1)} ${pluralize(value, unit)}`;
}

function getMainDisplay(result) {
    if (!result) return null;

    if (roundToTenth(result.hours * 60) < 60) {
        return formatTime(result.hours * 60, 'minute');
    } else if (roundToTenth(result.hours) < 8) {
        return formatTime(result.hours, 'hour');
    } else if (roundToTenth(result.days) < 5) {
        return formatTime(result.days, 'day');
    } else if (roundToTenth(result.months) < 1) {
        return formatTime(result.weeks, 'week');
    } else {
        return formatTime(result.months, 'month');
    }
}

function createBreakdownCard(value, unit) {
    return `
        <div class="breakdown-card">
            <p class="breakdown-value">${value.toFixed(1)}</p>
            <p class="breakdown-unit">${pluralize(value, unit)}</p>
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
        
        if (roundToTenth(result.hours * 60) >= 60) {
            breakdownHTML += createBreakdownCard(result.hours, 'hour');
        }
        if (roundToTenth(result.hours) >= 8) {
            breakdownHTML += createBreakdownCard(result.days, 'day');
        }
        if (roundToTenth(result.days) >= 5) {
            breakdownHTML += createBreakdownCard(result.weeks, 'week');
        }
        
        breakdown.innerHTML = breakdownHTML;
    } else {
        resultSection.classList.add('hidden');
        emptyState.classList.remove('hidden');
    }
}

calculateAndDisplay();
