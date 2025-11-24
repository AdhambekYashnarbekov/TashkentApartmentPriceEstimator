const SPECIAL_DISTRICTS = {
    "mirzo ulugbek": "Mirzo Ulug'bek",
    "olmzor": "Olmazor"
};

const CAPITALIZATION_FIX = {
    "yakkasaroy": "Yakkasaroy",
    "yashnobod": "Yashnobod",
    "yashnabod": "Yashnobod", // extra safety
    "yangihayot": "Yangihayot",
    "sergeli": "Sergeli",
    "shayhontohur": "Shayhontohur",
    "uchtepa": "Uchtepa",
    "chilonzor": "Chilonzor",
    "mirobod": "Mirobod",
    "bektemir": "Bektemir",
    "yunusobod": "Yunusobod"
};

function formatDistrictName(d) {
    let lower = d.toLowerCase();

    if (SPECIAL_DISTRICTS[lower]) return SPECIAL_DISTRICTS[lower];
    if (CAPITALIZATION_FIX[lower]) return CAPITALIZATION_FIX[lower];

    // Generic Title Case fallback
    return lower
        .split(" ")
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
}

function getRoomsValue() {
    let radios = document.getElementsByName("uiRooms");
    for (let r of radios) {
        if (r.checked) return parseInt(r.value);
    }
    return -1;
}

function getFloorValue() {
    let radios = document.getElementsByName("uiFloor");
    for (let r of radios) {
        if (r.checked) return parseInt(r.value);
    }
    return -1;
}

function onClickedEstimatePrice() {
    console.log("Estimate price button clicked");

    let size = document.getElementById("uiSqMeter").value;
    let rooms = getRoomsValue();
    let level = getFloorValue();
    let district = document.getElementById("uiLocations").value.toLowerCase();

    // Map Yunusobod to Olmazor for price calculation
    if (district === "yunusobod") district = "olmzor";

    // let url = "http://127.0.0.1:5000/predict_home_price";
    let url = "/api/predict_home_price";

    $.post(url, {
        rooms: rooms,
        size: parseFloat(size),
        district: district,
        level: level
    }, function(data, status) {
        console.log("Received:", data);

        let usd_price = data.estimated_price*2;

        // Convert to UZS
        let uzs_price = usd_price * 12030;
        let formatted = uzs_price.toLocaleString("en-US").replace(/,/g, " ");

        document.getElementById("uiEstimatedPrice").innerHTML =
            "<h2>" + formatted + " UZS</h2>";
    });
}

function onPageLoad() {
    console.log("Document loaded");

    // let url = "http://127.0.0.1:5000/get_location_names";
       let url = "/api/get_location_names";
    $.get(url, function(data, status) {
        console.log("Received district list:", data);

        if (data) {
            let districts = data.districts;
            $('#uiLocations').empty();
            $('#uiLocations').append(new Option("Choose a Location", "", true, true));

            // Ensure Yunusobod is always included
            if (!districts.includes("yunusobod")) districts.push("yunusobod");

            for (let d of districts) {
                let shownName = formatDistrictName(d);
                $('#uiLocations').append(new Option(shownName, d));
            }
        }
    });
}

window.onload = onPageLoad;
