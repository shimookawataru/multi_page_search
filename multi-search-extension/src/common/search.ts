export function performSearch(searchTerm: string, content: string): number[] {
    const regex = new RegExp(searchTerm, 'gi');
    let match;
    const results: number[] = [];

    while ((match = regex.exec(content)) !== null) {
        results.push(match.index);
        highlightResult(match.index, match[0].length);
    }

    if (results.length === 0) {
        console.log('No results found for:', searchTerm);
    }

    return results;
}

function highlightResult(startIndex: number, length: number): void {
    const range = document.createRange();
    const selection = window.getSelection();
    const textNode = document.body.firstChild;

    if (textNode) {
        range.setStart(textNode, startIndex);
        range.setEnd(textNode, startIndex + length);

        const span = document.createElement('span');
        span.className = 'search-result-highlight';
        span.appendChild(range.extractContents());
        range.insertNode(span);
    }
}