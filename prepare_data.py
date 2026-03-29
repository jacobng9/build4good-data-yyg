import csv
import json
import os
import math

INPUT_CSV = "Meteorite_Landings.csv"
OUTPUT_JS = "curated_meteorites.js"

# How many of the absolute heaviest, crater-causing meteorites do we want in the game?
TOP_N_HEAVIEST = 150

# Haversine Distance Calculator
def get_distance_miles(lat1, lon1, lat2, lon2):
    R = 3958.8  # Radius of earth in miles
    dLat = math.radians(lat2 - lat1)
    dLon = math.radians(lon2 - lon1)
    
    a = math.sin(dLat/2) * math.sin(dLat/2) + \
        math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * \
        math.sin(dLon/2) * math.sin(dLon/2)
    
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
    return R * c

def generate_class_lore(recclass):
    cls = recclass.lower()
    if "iron" in cls:
        return "A dense metallic fragment originating from the core of an ancient, shattered asteroid."
    elif "pallas" in cls or "mesosid" in cls:
        return "A rare 'stony-iron' meteorite, beautifully combining metal with rocky olivine crystals from a destroyed planetesimal's mantle."
    elif "martian" in cls or "shergottite" in cls or "nakhlite" in cls or "chassignite" in cls:
        return "A piece of Martian crust blasted into space by a massive impact before eventually falling to Earth!"
    elif "lunar" in cls:
        return "A chunk of the Moon's surface, ejected during a violent cratering event and caught by Earth's gravity."
    elif "howardite" in cls or "eucrite" in cls or "diogenite" in cls or "achondrite" in cls or "aubrite" in cls:
        return "An 'achondrite' stone that experienced intense volcanic melting on its parent asteroid billions of years ago."
    elif "c" in cls.split()[0] or "carbonaceous" in cls:
        return "A primitive 'carbonaceous chondrite' containing extremely ancient matter, including water and organic compounds."
    else:
        return "A 'stony chondrite', essentially unchanged since the very dawn of the solar system 4.5 billion years ago."

def clean_data():
    if not os.path.exists(INPUT_CSV):
        print(f"Error: {INPUT_CSV} not found.")
        return

    all_valid_meteorites = []
    
    with open(INPUT_CSV, "r", encoding="utf-8") as infile:
        reader = csv.DictReader(infile)
        
        for row in reader:
            lat_str = row.get("reclat", "")
            lng_str = row.get("reclong", "")
            mass_str = row.get("mass (g)", "")
            fall = row.get("fall", "")
            
            # Skip rows missing vital info
            if not lat_str or not lng_str or not mass_str:
                continue
                
            try:
                lat = float(lat_str)
                lng = float(lng_str)
                mass = float(mass_str)
            except ValueError:
                continue
                
            if lat == 0.0 and lng == 0.0:
                continue
                
            if lat < -60.0:
                continue
                
            year_val = row.get("year", "Unknown").split("-")[0] if row.get("year") else "Unknown"
            
            all_valid_meteorites.append({
                "name": row["name"],
                "mass": mass,
                "year": year_val,
                "lat": lat,
                "lng": lng,
                "type": row.get("recclass", "Unknown"),
                "status": fall
            })

    # Sort the meteorites by descending mass
    all_valid_meteorites.sort(key=lambda x: x["mass"], reverse=True)
    
    # Calculate global year counts across the entire 45k valid set
    year_counts = {}
    class_counts = {}
    for m in all_valid_meteorites:
        yr = m["year"]
        if yr != "Unknown":
            year_counts[yr] = year_counts.get(yr, 0) + 1
            
        cls = m["type"]
        if cls != "Unknown":
            class_counts[cls] = class_counts.get(cls, 0) + 1
            
    # Slice the list to keep only the absolute heaviest "Titan" meteorites
    titan_meteorites = all_valid_meteorites[:TOP_N_HEAVIEST]

    print(f"Calculating Fun Facts for the top {TOP_N_HEAVIEST} meteorites...")
    
    # Enrich the Top N meteorites with Fun Facts
    for i, titan in enumerate(titan_meteorites):
        # 1. Rank based on Size
        titan["rank"] = i + 1
        
        # 2. Year Stats
        yr = titan["year"]
        titan["yearCount"] = year_counts.get(yr, 1) if yr != "Unknown" else 1
        
        # 3. Class Rarity
        cls = titan["type"]
        titan["classCount"] = class_counts.get(cls, 1) if cls != "Unknown" else 1
        
        # 4. Local Area Density (100 miles)
        # We check this meteorite's lat/lng against EVERY OTHER meteorite in the 45k dataset
        nearby = 0
        for other in all_valid_meteorites:
            # Skip comparing a meteorite perfectly to itself.
            if other["name"] == titan["name"]: 
                continue
                
            dist = get_distance_miles(titan["lat"], titan["lng"], other["lat"], other["lng"])
            if dist <= 100.0:
                nearby += 1
                
        titan["nearbyCount"] = nearby
        
        # 5. Class Lore
        titan["classLore"] = generate_class_lore(titan["type"])

    # Save as a JavaScript file so the browser can load it without CORS/Server issues
    js_content = f"const curatedMeteorites = {json.dumps(titan_meteorites, indent=2)};"
    
    with open(OUTPUT_JS, "w", encoding="utf-8") as outfile:
        outfile.write(js_content)
        
    print("=============================================")
    print("TITAN MODE + FUN FACTS ACTIVATED!")
    print(f"Data saved to -> {OUTPUT_JS}")
    print("=============================================")

if __name__ == "__main__":
    clean_data()
