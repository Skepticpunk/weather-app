class panelDisplay {
  constructor(selector, data) {
    this.#panelDisplay = selector
    this.#panelData = data
  }
  #panelDisplay
  #panelData
  printResponse() {
    this.#panelDisplay.textContent = ("query result: " + JSON.stringify(this.#panelData));
  }
}

export { panelDisplay }
