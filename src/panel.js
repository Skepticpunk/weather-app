class panelDisplay {
  constructor(selector, data) {
    this.#panelDisplay = selector
    this.#panelData = data
  }
  #panelDisplay
  #panelData
  printResponse() {
    this.#panelDisplay.textContent = ('query result' + JSON.stringify(this.#panelData));
  }
  renderForm(formName) {
    // clear panel
    this.#panelDisplay.textContent = ''
    // create elements
    const addressForm = document.createElement('form');
    const fieldSet = document.createElement('fieldset');
    const legend = document.createElement('legend');
    const addressField = document.createElement('input');
    const submitButton = document.createElement('button');
    // set element attributes
    idTag = formName;
    addressForm.id = idTag + 'AddressForm';
    fieldSet.id = idTag + 'FieldSet';
    addressField.id = idTag + 'AddressField';
    submitButton.id = idTag + 'SubmitButton';
    // attach event listeners

    // append elements

  }
}

export { panelDisplay }
