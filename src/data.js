class queryData {
  //variables
  #result;
  #datetime;
  #latitude;
  #longitude;
  #humidity;
  #resolvedAddress;
  #temp;
  #tempmin;
  #tempmax;
  #windspeed;
  #winddir;
  #pressure;
  #visibility;
  //setters/setters
  get result() { return this.#result };
  set result(newResult) { this.#result = newResult };
  //functions
  async getQuery(location) {
    const response = await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + location + "?unitGroup=us&contentType=json");
    this.#result = await response.json();
    this.#datetime = this.#result.datetime;
    this.#latitude = this.#result.latitude;
    this.#longitude = this.#result.longitude;
    this.#humidity = this.#result.humidity;
    this.#resolvedAddress = this.#result.resolvedAddress;
    this.#temp = this.#result.temp;
    this.#tempmin = this.#result.tempmin;
    this.#tempmax = this.#result.tempmax;
    this.#windspeed = this.#result.windspeed;
    this.#winddir = this.#result.winddir;
  }
}

export { queryData }
