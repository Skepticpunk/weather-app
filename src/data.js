class queryData {
  constructor() {
    this.#data = {
      datetime: '',
      latitude: '',
      longitude: '',
      humidity: '',
      resolvedAddress: '',
      temp: '',
      tempmin: '',
      tempmax: '',
      windspeed: '',
      winddir: '',
      pressure: '',
      visibility: ''
    }
  }
  //variables
  #result;
  #data;
  //setters/setters
  get data() { return this.#data };
  set data(newData) { this.#data = newData }
  get result() { return this.#result };
  set result(newResult) { this.#result = newResult };
  //functions
  async getQuery(location) {
    const response = await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + location + "?unitGroup=us&contentType=json");
    this.#result = await response.json();
    // alert(JSON.stringify(this.#result)); // print entire query result for testing/rebug
    this.#data.datetime = this.#result.days[0].datetime;
    this.#data.latitude = this.#result.latitude;
    this.#data.longitude = this.#result.longitude;
    this.#data.humidity = this.#result.days[0].humidity;
    this.#data.resolvedAddress = this.#result.resolvedAddress;
    this.#data.temp = this.#result.days[0].temp;
    this.#data.tempmin = this.#result.days[0].tempmin;
    this.#data.tempmax = this.#result.days[0].tempmax;
    this.#data.windspeed = this.#result.days[0].windspeed;
    this.#data.winddir = this.#result.days[0].winddir;
    this.#data.pressure = this.#result.days[0].pressure;
    this.#data.visibility = this.#result.days[0].visibility;
  }
}

export { queryData }
