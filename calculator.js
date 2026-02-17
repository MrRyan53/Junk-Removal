// calculator.js

// Pricing calculation logic for Junk Removal services

function calculatePricing(weight, distance) {
    const basePrice = 50; // Base price for the service
    const weightRate = 1.5; // Rate per ton
    const distanceRate = 0.5; // Rate per mile

    let weightCost = weight * weightRate;
    let distanceCost = distance * distanceRate;

    let totalCost = basePrice + weightCost + distanceCost;
    return totalCost;
}

module.exports = calculatePricing;