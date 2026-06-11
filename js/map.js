const locations = document.querySelectorAll(".location-item");
const markers = document.querySelectorAll(".marker");

function activateLocation(id){

    locations.forEach(item=>{
        item.classList.remove("active");
    });

    markers.forEach(marker=>{
        marker.classList.remove("active");
    });

    document
        .querySelector(`.location-item[data-id="${id}"]`)
        .classList.add("active");

    document
        .querySelector(`.marker[data-id="${id}"]`)
        .classList.add("active");
}

/* Click left item */

locations.forEach(item=>{

    item.querySelector(".location-header")
    .addEventListener("click", ()=>{

        activateLocation(item.dataset.id);

        item.scrollIntoView({
            behavior:"smooth",
            block:"center"
        });

    });

});

/* Click map marker */

markers.forEach(marker=>{

    marker.addEventListener("click", ()=>{

        activateLocation(marker.dataset.id);

        document
        .querySelector(
          `.location-item[data-id="${marker.dataset.id}"]`
        )
        .scrollIntoView({
            behavior:"smooth",
            block:"center"
        });

    });

});