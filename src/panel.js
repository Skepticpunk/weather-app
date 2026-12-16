class panelDisplay {
  constructor(selector, data) {
    this.#panelDisplay = selector
    this.#panelData = data
  }
  #panelDisplay
  #panelData
  printResponse() {
    this.#panelDisplay.textContent = ('query result' + JSON.stringify(this.#panelData.data));
  }
  renderForm(formName) {
    // clear panel
    //this.#panelDisplay.textContent = ''
    // create elements
    const addressForm = document.createElement('form');
    const fieldSet = document.createElement('fieldset');
    const legend = document.createElement('legend');
    const addressField = document.createElement('input');
    const submitButton = document.createElement('button');
    // set element attributes
    const idTag = formName;
    addressForm.id = idTag + 'AddressForm';
    addressForm.noValidate = true;
    legend.textContent = 'enter address';
    fieldSet.id = idTag + 'FieldSet';
    addressField.id = idTag + 'AddressField';
    submitButton.id = idTag + 'SubmitButton';
    submitButton.textContent = 'Submit';
    // attach event listeners
    submitButton.addEventListener('click', (event) => { 
      this.#panelData.getQuery(addressField.value);
      this.printResponse()
    });
    // append elements
    addressForm.append(fieldSet);
    fieldSet.append(legend);
    fieldSet.append(addressField);
    fieldSet.append(submitButton);
    this.#panelDisplay.append(addressForm);
  }
}

export { panelDisplay }
