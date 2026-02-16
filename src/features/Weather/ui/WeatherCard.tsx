import styles from './WeatherCard.module.scss'
import { ArrowBottom, ArrowTop, MapPin, Moon, Sun } from '../assets'
import { useGetCityQuery, useGetWeatherQuery } from '../api'
import { useEffect, useState } from 'react'

const WeatherCard = () => {
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null)

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      setCoords({ lat: position.coords.latitude, lon: position.coords.longitude })
    })
  }, [])

  const { data: weatherData, error: weatherError, isLoading: weatherLoading } = useGetWeatherQuery(coords ?? { lat: 0, lon: 0 });

  const { data: cityData, error: cityError, isLoading: cityLoading } = useGetCityQuery(coords ?? { lat: 0, lon: 0 });


  return (
    <div className={styles['weather-card']}>
      <div className={styles.title}>
        <img src={MapPin} alt="icon map pin" />
        <h3>{cityData?.address?.city}</h3>
      </div>
      <div className={styles['weather-card_content']}>
        <div className={styles['weather-card_current-info']}>
          <h2>{weatherData?.current_weather?.temperature}°</h2>
          <h5>{weatherData?.current_weather?.weathercode ? 'Sunny' : 'Cloudy'}</h5>
        </div>
        <div className={styles['weather-card_temperature']}>
          <img src={weatherData?.current_weather?.isDay ? Sun : Moon} alt="icon" />
          <div className={styles['weather-card_temperature-content']}>
            <div>
              <img src={ArrowBottom} alt="arrow" />
              <h5>+{weatherData?.daily?.temperature_2m_min[0]}</h5>
            </div>
            <div>
              <img src={ArrowTop} alt="arrow" />
              <h5>{weatherData?.daily?.temperature_2m_max[0] > 0
                ? `+${weatherData?.daily?.temperature_2m_max[0].toFixed(1)}°`
                : `${weatherData?.daily?.temperature_2m_max[0].toFixed(1)}°`}</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard