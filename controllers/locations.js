const homelist = (req, res) => {
  res.render('index', {
    title: 'Loc8r - Find places to work with wifi near you!',
    pageHeader: {
      title: 'Loc8r',
      strapline: 'Find places to eat and work with wifi near you!'
    },
    locations: [
      {
        name: 'Biryani House',
        address: '12 RTC Cross Road, Hyderabad',
        rating: 5,
        facilities: ['Food', 'Wifi', 'Outdoor seating'],
        distance: '500m'
      },
      {
        name: 'Cafe Coffee Day',
        address: '45 MG Road, Hyderabad',
        rating: 4,
        facilities: ['Coffee', 'Wifi', 'Snacks'],
        distance: '1km'
      }
    ]
  });
};

// ADD THIS NEW FUNCTION
const locationInfo = (req, res) => {
  res.render('location-info', {
    title: 'Biryani House',
    location: {
      name: 'Biryani House',
      address: '12 RTC Cross Road, Hyderabad',
      rating: 5,
      facilities: ['Food', 'Wifi', 'Outdoor seating'],
      openingTimes: [
        { days: 'Monday - Friday', opening: '11:00am', closing: '11:00pm', closed: false },
        { days: 'Saturday', opening: '12:00pm', closing: '11:00pm', closed: false },
        { days: 'Sunday', closed: true }
      ],
      reviews: [
        { author: 'Avinash', rating: 5, timestamp: '10 Aug 2025', reviewText: 'Amazing biryani and great ambiance!' },
        { author: 'Tanish', rating: 4, timestamp: '12 Aug 2025', reviewText: 'Good food but a bit crowded.' }
      ]
    }
  });
};

// UPDATE THIS LINE
module.exports = {
  homelist,
  locationInfo // Make sure to export the new function
};