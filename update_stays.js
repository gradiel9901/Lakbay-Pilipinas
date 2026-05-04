const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

const typeDetails = {
    'Resort': { 
        incentives: ['Free Welcome Drink', 'Buffet Breakfast', 'Private Beach Access'],
        promos: ['20% off for 4+ nights', 'Spa Credit: ₱500 included']
    },
    'Hotel': {
        incentives: ['Complimentary Gym', 'Free High-speed WiFi', 'Late Check-out (2PM)'],
        promos: ['Early Bird: 15% off', 'Weekend Stay Special']
    },
    'Hostel': {
        incentives: ['Social Mixer Events', 'Common Kitchen Access', 'Free City Map'],
        promos: ['Backpacker Special: 10% off', 'Book 5 nights, get 1 free']
    },
    'Guesthouse': {
        incentives: ['Local Tour Discount', 'Home-cooked Breakfast', 'Personal Concierge'],
        promos: ['Long Stay Discount', 'Refer a Friend: ₱200 off']
    },
    'Inn': {
        incentives: ['Morning Coffee Service', 'Daily Housekeeping', 'Bike Rental Discount'],
        promos: ['Flash Sale: ₱300 off', 'Summer Deal']
    },
    'Lodge': {
        incentives: ['Nature Guide Included', 'Hiking Gear Rental', 'Mountain View Deck'],
        promos: ['Adventure Pack: 10% off', 'Group Booking Discount']
    },
    'Camp': {
        incentives: ['Bonfire Setup', 'Marshmallow Kit', 'Star Gazing Map'],
        promos: ['Weekend Camping Deal', 'Outdoor Adventure Promo']
    },
    'Glamping': {
        incentives: ['Luxury Tent Setup', 'Breakfast in Bed', 'Private Fire Pit'],
        promos: ['Glamp-out Special', 'Anniversary Promo']
    },
    'Liveaboard': {
        incentives: ['Daily Diving Gear', 'All-inclusive Meals', 'Reef Guide'],
        promos: ['Season Opener: ₱2,000 off', 'Diver Group Rate']
    }
};

// Find the SPOTS array
const startMarker = 'const SPOTS = [';
const endMarker = '];';
let startIndex = content.indexOf(startMarker);
let endIndex = content.indexOf(endMarker, startIndex) + endMarker.length;

if (startIndex === -1 || endIndex === -1) {
    console.error('Could not find SPOTS array');
    process.exit(1);
}

let spotsStr = content.substring(startIndex + startMarker.length - 1, endIndex);

// We'll use a regex to find all objects inside nearbyStays: [ ... ]
// and inject the new fields.
// This is safer than eval for partial updates.
const nearbyStaysRegex = /nearbyStays:\s*\[([\s\S]*?)\]/g;

let updatedSpotsStr = spotsStr.replace(nearbyStaysRegex, (match, staysContent) => {
    // staysContent is the list of { name: ..., type: ... }
    const stayObjRegex = /\{\s*name:\s*\"(.*?)\",\s*type:\s*\"(.*?)\"([\s\S]*?)\}/g;
    
    return 'nearbyStays: [' + staysContent.replace(stayObjRegex, (objMatch, name, type, rest) => {
        const details = typeDetails[type] || typeDetails['Hotel'];
        const email = `reservations@${name.toLowerCase().replace(/ /g, '').replace(/[^a-z]/g, '')}.com`;
        const phone = `+63 9${Math.floor(100000000 + Math.random() * 900000000)}`;
        const incentiveStr = JSON.stringify(details.incentives);
        const promo = details.promos[Math.floor(Math.random() * details.promos.length)];
        
        // Remove trailing comma if it exists in rest
        let cleanRest = rest.trim();
        if (cleanRest.endsWith(',')) cleanRest = cleanRest.slice(0, -1);
        if (cleanRest.length > 0) cleanRest = ', ' + cleanRest;

        return `{ 
                name: "${name}", 
                type: "${type}"${cleanRest},
                email: "${email}",
                phone: "${phone}",
                incentives: ${incentiveStr},
                promo: "${promo}"
              }`;
    }) + ']';
});

content = content.substring(0, startIndex + startMarker.length - 1) + updatedSpotsStr + content.substring(endIndex);
fs.writeFileSync('index.html', content);
console.log('Successfully updated stays data.');
