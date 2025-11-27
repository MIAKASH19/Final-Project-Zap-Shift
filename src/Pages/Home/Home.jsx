import React from 'react'
import Banner from './Banner'
import Reviews from './Reviews'

const reviewsPromise = fetch('/data/reviews.json').then(res => res.json());

const Home = () => {
  return (
    <div>
        <Banner></Banner>
        <Reviews reviewsPromise={reviewsPromise}></Reviews>
    </div>
  )
}

export default Home