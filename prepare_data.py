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
    for m in all_valid_meteorites:
        yr = m["year"]
        if yr != "Unknown":
            year_counts[yr] = year_counts.get(yr, 0) + 1
            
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
        
        # 3. Local Area Density (100 miles)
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
