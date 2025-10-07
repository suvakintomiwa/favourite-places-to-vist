
        const inputEl = document.querySelector('#student-input')
        const checkBtn = document.querySelector("#check-btn")
        const outputSection = document.querySelector("#output-section")
        const errorMessage = document.querySelector("#error-message")
        const studentNameEl = document.querySelector("#student-name")
        const placeInfoEl = document.querySelector("#place-info")
        const placeImageEl = document.querySelector("#place-image")
        const placeDescriptionEl = document.querySelector("#place-description")
        const suggestions = document.querySelectorAll('.suggestion')

       const StuList = {
    "Ogbor Isreal": {
        place: "Paris, France - The City of Lights",
        image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Akeem Osasana": {
        place: "Tokyo, Japan - Land of the Rising Sun",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Oluwafemi Bankole": {
        place: "New York City, USA - The Big Apple",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Ogunmakin Sunday Adewumi": {
        place: "Dubai, UAE - Desert Paradise",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Omonijo Akintomiwa James": {
        place: "Bali, Indonesia - Island of Gods",
        image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Oriola Isreal": {
        place: "Santorini, Greece - White and Blue Beauty",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Babatunde Oluwasola": {
        place: "London, UK - Royal Capital",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Oluwaseun Ojo": {
        place: "Barcelona, Spain - Gaudi's Masterpiece",
        image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Oluwaseun Adeomi": {
        place: "Rio de Janeiro, Brazil - Carnival City",
        image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Daramola Emmanuel": {
        place: "Rome, Italy - Eternal City",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Onasanya Solomon Adewumi": {
        place: "Cape Town, South Africa - Table Mountain",
        image: "https://images.unsplash.com/photo-1506970840112-4b88331a4d98?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Bello Emmanuelah Segun": {
        place: "Sydney, Australia - Opera House",
        image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Williams Damilola": {
        place: "Amsterdam, Netherlands - Canal City",
        image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Oluwatosin Sapphire Oguntuase": {
        place: "Kyoto, Japan - Traditional Temples",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Williams David Adedara": {
        place: "Maldives - Tropical Paradise",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Joshua Favour Oluwalade": {
        place: "Istanbul, Turkey - Crossroads of Civilizations",
        image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Promise Morolake Ogunlade": {
        place: "Swiss Alps - Mountain Wonderland",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Ayowande Olamide Adeoye": {
        place: "Las Vegas, USA - Entertainment Capital",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Oluwatobi Olufidipe": {
        place: "Singapore - Garden City",
        image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Covenant Oluwatoyin sunkanmi": {
        place: "Venice, Italy - Floating City",
        image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Emmanuel Alabi": {
        place: "Hong Kong - Skyscraper Metropolis",
        image: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Stephen Olaoye": {
        place: "Egypt - Land of Pyramids",
        image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Oluwafemi Charles Adebowale": {
        place: "Bangkok, Thailand - Street Food Heaven",
        image: "https://images.unsplash.com/photo-1558422450-86e53cc362e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Olamilekan Fawaz Olowoyo": {
        place: "Canada - Niagara Falls",
        image: "https://images.unsplash.com/photo-1587899890722-37ccf7ee8d84?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Emmanuel Segun Alebiosu": {
        place: "South Korea - K-Pop Capital",
        image: "https://images.unsplash.com/photo-1534274867514-d5b47ef89edb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Oluwatosin Adeniyi": {
        place: "Hawaii, USA - Volcanic Islands",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Ademola Lawrence Amusat": {
        place: "Germany - Black Forest",
        image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Idris Opeyemi Alebiosu": {
        place: "India - Taj Mahal",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "David Kusimo": {
        place: "Brazil - Amazon Rainforest",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Esther Oluwaseun": {
        place: "France - French Riviera",
        image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Tope Eniola": {
        place: "Morocco - Sahara Desert",
        image: "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Eyitayo Miracle Fawamide": {
        place: "Ireland - Cliffs of Moher",
        image: "https://images.unsplash.com/photo-1543056337-9b0f3c39d56f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Faith Fisayo Samuel Ololade": {
        place: "Vietnam - Ha Long Bay",
        image: "https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Akeju Tosin Christianah": {
        place: "Peru - Machu Picchu",
        image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Olawumi Michael Olalekan": {
        place: "Kenya - Safari Adventure",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Esther Royalty Akinfolahan": {
        place: "Norway - Northern Lights",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Blessing Ifeoma Ezieh": {
        place: "Argentina - Patagonia",
        image: "https://images.unsplash.com/photo-1589330273590-6d6f645faf5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Bassey David Okon": {
        place: "Scotland - Highland Castles",
        image: "https://images.unsplash.com/photo-1534274867514-d5b47ef89edb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Fawamide Collins": {
        place: "New Zealand - Middle-earth",
        image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    "Adeosun Oluwakemi": {
        place: "Portugal - Coastal Beauty",
        image: "https://images.unsplash.com/photo-1518693800326-7d59d6fe6d6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    }
};

        checkBtn.addEventListener('click', () => {
            const student = inputEl.value.trim()
            errorMessage.textContent = ""
            outputSection.style.display = "none"
            
            if(student === ""){
                errorMessage.textContent = "Please enter a student name"
                return
            }
            
            if(StuList[student]){
                studentNameEl.textContent = student
                placeInfoEl.textContent = StuList[student].place
                placeImageEl.src = StuList[student].image
                placeImageEl.alt = StuList[student].place
                placeDescriptionEl.textContent = StuList[student].description
                outputSection.style.display = "block"
                
                // Scroll to results
                outputSection.scrollIntoView({ behavior: 'smooth' })
            } else {
                errorMessage.textContent = `${student} is not found in our database. Try one of the suggestions above.`
            }
        })

        // Add Enter key functionality
        inputEl.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') {
                checkBtn.click()
            }
        })
