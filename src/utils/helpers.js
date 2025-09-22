// src/utils/helpers.js - Utility functions for the Magician's Democratic Network

// Format date to a more readable format
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}

// Calculate vote percentage
function calculatePercentage(votes, total) {
    if (total === 0) return 0;
    return Math.round((votes / total) * 100);
}

// Check if referendum has reached quorum (5%)
function hasReachedQuorum(voteCount, totalUsers) {
    return (voteCount / totalUsers) >= 0.05;
}

// Check if referendum is approved (2/3 threshold)
function isReferendumApproved(yesVotes, noVotes) {
    const totalVotes = yesVotes + noVotes;
    if (totalVotes === 0) return false;
    return (yesVotes / totalVotes) >= (2/3);
}

// Get top two candidates for admin positions
function getTopTwoCandidates(voteData) {
    // Sort candidates by vote count in descending order
    const sortedCandidates = [...voteData].sort((a, b) => b.votes - a.votes);
    return sortedCandidates.slice(0, 2);
}

// Check if user is admin
function isAdmin(user) {
    // In a real app, this would check against the database
    // For now, we'll use a simple check
    return user && (user.is_admin || false);
}

// Debounce function to limit rate of function calls
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Export all functions
export {
    formatDate,
    calculatePercentage,
    hasReachedQuorum,
    isReferendumApproved,
    getTopTwoCandidates,
    isAdmin,
    debounce
};