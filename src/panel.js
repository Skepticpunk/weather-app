class panelDisplay {
  constructor(selector, data) {
    this.#panelDisplay = selector
    this.#panelData = data
    this.#addressForm = document.querySelector('#addressForm')
    this.#fieldSet = document.querySelector('#addressForm > fieldset')
    this.#legend = document.querySelector('#addressForm > fieldset > legend')
    this.#addressField = document.querySelector('#addressForm > fieldset > input')
    this.#submitButton = document.querySelector('#submitButton')
    this.#tempDisplay = document.querySelector('#tempDisplay')
    this.#resolvedAddress = document.querySelector('#resolvedAddress')
    this.#latLong = document.querySelector('#latLong')
    this.#dateTime = document.querySelector('#dateTime')
    this.#temp = document.querySelector('#temp')
    this.#min = document.querySelector('#min')
    this.#max = document.querySelector('#max')
    this.#tempScaleButton = document.querySelector('#tempScaleButton')
    this.#windDisplay = document.querySelector('#windView')
    this.#windSpeed = document.querySelector('#windSpeed')
    this.#windDir = document.querySelector('#windDir')
    this.#humidDisplay = document.querySelector('#humidityView')
    this.#humidity = document.querySelector('#humidity')
    this.#pressure = document.querySelector("#pressure")
    // init flags
    this.#celsius = false
    // attach event listeners
    this.#addressForm.addEventListener('submit', (event) => { event.preventDefault() })
    this.#submitButton.addEventListener('click', (event) => { 
      this.#panelData.getQuery(addressField.value);
      this.printResponse()
    });
    this.#tempScaleButton.addEventListener('click', () => { this.toggleTempFormat() })
  }
  // main variables
  #panelDisplay
  #panelData
  // form elements
  #addressForm
  #fieldSet
  #legend
  #addressField
  #submitButton
  // weather view elements
  // temperature view
  #tempDisplay
  #resolvedAddress
  #latLong
  #dateTime
  #temp
  #celsius
  #min
  #max
  #tempScaleButton
  // wind view
  #windDisplay
  #windSpeed
  #windDir
  // humidity/pressure view
  #humidDisplay
  #humidity
  #pressure
  // functions
  printResponse() {
    this.renderWeather()
    this.renderForm()
  }
  toggleTempFormat() {
    if(this.#celsius == false) {
      this.#temp.textContent = (this.#panelData.data.temp - 32) / 1.8 + " C"
      this.#min.textContent = (this.#panelData.data.tempmin - 32) / 1.8 + " C"
      this.#max.textContent = (this.#panelData.data.tempmax - 32) / 1.8 + " C"
      this.#celsius = true
      this.#tempScaleButton.textContent = "Switch to Fahrenheit"
    } else {
      this.#temp.textContent = this.#panelData.data.temp + " F"
      this.#min.textContent = this.#panelData.data.tempmin + " F"
      this.#max.textContent = this.#panelData.data.tempmax + " F"
      this.#celsius = false
      this.#tempScaleButton.textContent = "Switch to Celcius"
    }
  }
  renderWeather() {
    this.#resolvedAddress.textContent = this.#panelData.data.resolvedAddress;
    this.#latLong.textContent = this.#panelData.data.latitude.toString() + ", " + this.#panelData.data.longitude.toString();
    this.#dateTime.textContent = this.#panelData.data.datetime;
    this.#temp.textContent = this.#panelData.data.temp + " F";
    this.#min.textContent = this.#panelData.data.tempmin + " F";
    this.#max.textContent = this.#panelData.data.tempmax + " F";
    this.#windSpeed.textContent = this.#panelData.data.windspeed + " mph";
    this.#windDir.textContent = this.#panelData.data.winddir;
    this.#humidity.textContent = this.#panelData.data.humidity + "%";
    this.#pressure.textContent = this.#panelData.data.pressure + " hPa";
  }
  renderForm(formName) {
    // set element attributes
    const idTag = formName;
    this.#addressForm.noValidate = true;
    this.#legend.textContent = 'enter address';
    this.#submitButton.textContent = 'Submit';
    // append elements
    this.#addressForm.append(this.#fieldSet);
    this.#fieldSet.append(this.#legend);
    this.#fieldSet.append(this.#addressField);
    this.#fieldSet.append(this.#submitButton);
    this.#tempDisplay.append(this.#addressForm);
  }
}

export { panelDisplay }
