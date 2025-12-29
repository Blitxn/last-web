function challenge7(votes) {
    if (votes.length === 0) {
        return "There is not vote yet";
    }
    let count = {};
    for (let i = 0; i < votes.length; i++) {
        let v = votes[i];
        count[v] = (count[v] || 0) + 1;
    }
    let maxVotes = Math.max(...Object.values(count));
    let winners = [];
    for (let candidate in count) {
        if (count[candidate] === maxVotes) {
            winners.push(candidate);
        }
    }
    if (winners.length === 1) {
        return winners[0] + " is the winner";
    } else {
        return winners.join(" and ") + " are both winners";
    }
}
