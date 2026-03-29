const movies = [
    { id: 1, title: "Inception", genre: "Thriller", year: 2010, rating: 4.8, image: "https://i.pinimg.com/1200x/b0/ae/a4/b0aea49646879a043ad9f6ec3002e99f.jpg" },
    { id: 2, title: "The Dark Knight", genre: "Action", year: 2008, rating: 4.9, image: "https://i.pinimg.com/736x/d6/8e/d7/d68ed7640751a026ca8968f2faffa909.jpg" },
    { id: 3, title: "Interstellar", genre: "Adventure", year: 2014, rating: 4.7, image: "https://i.pinimg.com/736x/18/50/11/185011444ab089511246b2052c09e340.jpg" },
    { id: 4, title: "John Wick", genre: "Action", year: 2014, rating: 4.3, image: "https://i.pinimg.com/736x/bf/85/bf/bf85bf1bd467bac2bc9c63350ee0b802.jpg" },
    { id: 5, title: "Mad Max: Fury Road", genre: "Action", year: 2015, rating: 4.6, image: "https://i.pinimg.com/736x/fa/de/e8/fadee85208ca3164b62e6c6b38662330.jpg" },
    { id: 6, title: "The Revenant", genre: "Adventure", year: 2015, rating: 4.2, image: "https://i.pinimg.com/736x/bd/8a/f5/bd8af50887873b4bc90adf0abed3dab4.jpg" },
    { id: 7, title: "Shutter Island", genre: "Thriller", year: 2010, rating: 4.5, image: "https://i.pinimg.com/1200x/be/42/79/be42798ae9f2053ce10dd4e4a33d091f.jpg" },
    { id: 8, title: "Gladiator", genre: "Action", year: 2000, rating: 4.6, image: "https://i.pinimg.com/736x/4f/de/67/4fde6719f362acd66439356433a5929a.jpg" },
    { id: 9, title: "Avengers: Endgame", genre: "Action", year: 2019, rating: 4.8, image: "https://i.pinimg.com/1200x/0d/e3/c3/0de3c3a2e6482057a7c494e5838e7e59.jpg" },
    { id: 10, title: "The Prestige", genre: "Thriller", year: 2006, rating: 4.5, image: "https://i.pinimg.com/736x/64/59/99/6459996b50f01de90738cecd75fb7c2b.jpg" },
    { id: 11, title: "Jurassic World", genre: "Adventure", year: 2015, rating: 4.1, image: "https://i.pinimg.com/1200x/10/a3/9e/10a39ea04eb4a8de52fde6c6e1d02843.jpg" },
    { id: 12, title: "Skyfall", genre: "Action", year: 2012, rating: 4.4, image: "https://i.pinimg.com/736x/32/7a/3b/327a3bb6eb2d674ddaa479cacdb5983e.jpg" },
    { id: 13, title: "The Matrix", genre: "Action", year: 1999, rating: 4.7, image: "https://i.pinimg.com/1200x/3d/b6/0c/3db60c63f66a7dd497563f1cf030f64a.jpg" },
    { id: 14, title: "Tenet", genre: "Thriller", year: 2020, rating: 4.0, image: "https://i.pinimg.com/736x/b0/e3/83/b0e383810731a1a41bb298360a476729.jpg" },
    { id: 15, title: "Avatar", genre: "Action", year: 2009, rating: 4.7, image: "https://i.pinimg.com/736x/f3/e3/3d/f3e33d9361bb4986b75645df7c29cd26.jpg" },
    { id: 16, title: "The Martian", genre: "Adventure", year: 2015, rating: 4.3, image: "https://i.pinimg.com/1200x/38/3c/f4/383cf44150a3b2bd1565253d6a546d6b.jpg" },
    { id: 17, title: "Edge of Tomorrow", genre: "Action", year: 2014, rating: 4.4, image: "https://i.pinimg.com/736x/6c/a0/ef/6ca0efe15b48709025abafcaf54bdcfe.jpg" },
    { id: 18, title: "Gone Girl", genre: "Thriller", year: 2014, rating: 4.2, image: "https://i.pinimg.com/736x/df/a3/bd/dfa3bdcfb31636e121e6d431bc4403dd.jpg" },
    { id: 19, title: "Pirates of the Caribbean", genre: "Adventure", year: 2003, rating: 4.5, image: "https://i.pinimg.com/1200x/c8/b5/15/c8b51579ee94d132b00038458bc192f3.jpg" },
    { id: 20, title: "The Batman", genre: "Action", year: 2022, rating: 4.3, image: "https://i.pinimg.com/1200x/5d/18/6d/5d186d71ce36a87f2217258faaf3f709.jpg" },
    { id: 21, title: "The Conjuring", genre: "Horror", year: 2013, rating: 4.5, image: "https://i.pinimg.com/1200x/e6/3e/21/e63e21ebdba9a10143215b990c0d06ce.jpg" }
];

//assuming this array of object  as a API data

const container = document.getElementById("movieContainer");
const searchbtn = document.getElementById("searchBtn");

//Master Function
function displayMovies(data) {
    const movieArray = Array.isArray(data) ? data : [data];

    container.innerHTML = movieArray.map(movie =>
        `
             <div class="col-lg-4 col-md-6 col-sm-12">
                    <div class="card shadow-sm text-center h-100">
                        <div class="img-wrapper overflow-hidden">
                            <img src="${movie.image}" class="img-fluid  movie-img">
                        </div>
                        <div class="card-body text-center">
                        <h3 class="card-title h-48 overflow-hidden">${movie.title}</h3>
                        <div class="d-flex justify-content-around">
                        <p class="text-muted">${movie.genre} ● ${movie.year}</p>
                        <p class="text-muted"><i class="bi bi-star-fill text-warning"></i> ${movie.rating}</p>
                        </div>
                        <div class="d-flex gap-2 mt-2">
                         <button class="btn btn-primary w-50 btn-sm">Watch Now</button>
                         <button class="btn btn-outline-primary w-50 btn-sm">Add to watchlist</button>
                         </div>
                        </div>
                       </div>
                    </div>
            
        `
    ).join("");


}
//  searchMovie()
searchbtn.addEventListener("click", async () => {
    const input = document.getElementById("searchInput").value.trim();

    if (input === "") {
        container.innerHTML = `
        <div class="alert alert-warning text-center small p-2 w-50">Please enter a movie name</div>
        `;
        return;
    }
    container.innerHTML = ""

    //FIND  a specific movie 
    const findMovieByTitle = movies.find(movieParameter =>
        movieParameter.title.toLowerCase() === input.toLowerCase() //reverse engineering 
    );

    if (!findMovieByTitle) {
        container.innerHTML = `<p class="alert alert-warning text-center small p-2 w-50">Movie not found</p>`
        return;
    }
    displayMovies(findMovieByTitle);
});

//showAll()

showAllBtn.addEventListener("click", () => {
    updateTitle("all");
    displayMovies(movies);
});

//FILTER()
//Show only Thriller movies

thrillerBtn.addEventListener("click", () => {
    updateTitle("Thriller")
    const thrillerMovies = movies.filter((thrillerParameter) => {
        return thrillerParameter.genre === "Thriller";
    });
    displayMovies(thrillerMovies);
}
)
//rating 4.5 and above
ratingsBtn.addEventListener("click", () => {
    updateTitle("rating");
    const rating = movies.filter((ratingParameter) => {
        return ratingParameter.rating >= 4.5;
    });
    displayMovies(rating);
})
//Show only Action movies

actionBtn.addEventListener("click", () => {
    updateTitle("Action");
    const actionMovies = movies.filter((actionParameter) => {
        return actionParameter.genre === "Action";
    });
    displayMovies(actionMovies);
})
//Year after 2012 movies
yearBtn.addEventListener("click", () => {
    updateTitle("year");
    const year2012 = movies.filter((after2012Parameter) => {
        return after2012Parameter.year > 2012;
    })
    displayMovies(year2012);
})

//FIND & INCLUDE() 
// To find the Trending movies


trendingBtn.addEventListener("click", () => {
    updateTitle("trending");
    const trendingList = ["Inception", "Jurassic World", "John Wick"]
    const trendingMovies = movies.filter(trendingParameter =>
        trendingList.includes(trendingParameter.title)
    );
    displayMovies(trendingMovies);

});
//Update title

function updateTitle(categoryParameter) {
    const title = document.getElementById("movieTitle");

    if (categoryParameter === "Action") {
        title.textContent = "💥Action Movies";
    } else if (categoryParameter === "Thriller") {
        title.textContent = "🎭Thriller Movies";
    } else if (categoryParameter === "year") {
        title.textContent = "📅 Movies after 2012";
    } else if (categoryParameter === "rating") {
        title.textContent = "⭐ Top Rated Movies";
    } else if (categoryParameter === "trending") {
        title.textContent = "🔥 Trending Movies";
    } else {
        title.textContent = "🎬All Movies";

    }
}

// All movies displayed in a  default

displayMovies(movies);



