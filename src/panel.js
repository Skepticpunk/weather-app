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
  renderForm() {
    // clear panel
    this.#panelDisplay.textContent = ''
    // create, name and append elements

    // attach event listeners
  }
}

export { panelDisplay }
