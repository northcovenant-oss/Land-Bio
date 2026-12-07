/*
 * MAP IMAGES
 * ----------
 * The images behind the land bio map's dropdown maps (files in /maps).
 * Each entry:
 *
 *   key: {
 *     href:      'maps/xxx.webp'       the map image
 *     x, y, width, height              where it sits, in map units (the map is
 *                                      1917.7 x 958.85 for the whole world)
 *     caption:   'text'                shown in the legend box
 *     legendImg: 'maps/xxx-legend.webp'  (optional) the map's own legend/colour bar
 *     legend:    [{label, color}, ...]   (optional) legend drawn as swatches
 *   }
 *
 * A key that isn't listed here shows as a "coming soon" placeholder. The keys
 * are wired to menu entries in map.js (LAYER_GROUPS).
 */
// Layout B world. Maps not listed here (Trewartha) show as "coming soon".
// Layout B world. Maps not listed here (Trewartha) show as "coming soon".
const MAP_IMAGES = {
  "topography": {
    "href": "maps/topography.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "Topography and bathymetry: elevation above and depth below sea level. Blue lines: rivers.",
    "legend": [
      {
        "label": "below −6,000 m",
        "color": "#0b2f46"
      },
      {
        "label": "−6,000 to −5,000 m",
        "color": "#114057"
      },
      {
        "label": "−5,000 to −4,000 m",
        "color": "#175165"
      },
      {
        "label": "−4,000 to −3,000 m",
        "color": "#1e6273"
      },
      {
        "label": "−3,000 to −2,000 m",
        "color": "#287482"
      },
      {
        "label": "−2,000 to −1,000 m",
        "color": "#3c8693"
      },
      {
        "label": "−1,000 to −200 m",
        "color": "#569aa3"
      },
      {
        "label": "−200 to 0 m (shelf)",
        "color": "#76b2b6"
      },
      {
        "label": "0–200 m",
        "color": "#76a056"
      },
      {
        "label": "200–500 m",
        "color": "#b0be64"
      },
      {
        "label": "500–1,000 m",
        "color": "#eada7c"
      },
      {
        "label": "1,000–2,000 m",
        "color": "#cca564"
      },
      {
        "label": "2,000–3,000 m",
        "color": "#b46e4e"
      },
      {
        "label": "3,000–4,500 m",
        "color": "#8c3434"
      },
      {
        "label": "above 4,500 m",
        "color": "#68242e"
      }
    ]
  },
  "koppen": {
    "href": "maps/koppen.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "Köppen–Geiger climate classification.",
    "legendImg": "maps/koppen-legend.webp"
  },
  "biomes": {
    "href": "maps/biomes.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "Biomes: natural vegetation from climate and terrain.",
    "legendImg": "maps/biomes-legend.webp"
  },
  "temp_annual": {
    "href": "maps/temp_annual.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "Annual mean temperature. Blue line: 0 °C.",
    "legendImg": "maps/temp_annual-legend.webp"
  },
  "temp_jan": {
    "href": "maps/temp_jan.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "January mean temperature (northern winter, southern summer). Blue line: 0 °C.",
    "legendImg": "maps/temp_jan-legend.webp"
  },
  "temp_jul": {
    "href": "maps/temp_jul.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "July mean temperature (northern summer, southern winter). Blue line: 0 °C.",
    "legendImg": "maps/temp_jul-legend.webp"
  },
  "temp_range": {
    "href": "maps/temp_range.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "Seasonal temperature range (continentality): July minus January, absolute.",
    "legendImg": "maps/temp_range-legend.webp"
  },
  "currents": {
    "href": "maps/currents.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "Major ocean gyres: the big wind-driven loops of each ocean basin, strongest along their western edges. Red currents carry warm water poleward, blue carry cold water toward the equator.",
    "legendImg": "maps/currents-legend.webp"
  },
  "haz_earthquakes": {
    "href": "maps/haz_earthquakes.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "Earthquake hazard from the present-day plate boundaries: highest along converging plates (subduction zones and mountain-building collisions) and sliding transform faults.",
    "legendImg": "maps/haz_earthquakes-legend.webp"
  },
  "haz_volcanoes": {
    "href": "maps/haz_volcanoes.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "Volcanoes by setting: explosive arcs above subduction zones, effusive rift volcanoes, collision-belt fields and ridge islands.",
    "legendImg": "maps/haz_volcanoes-legend.webp"
  },
  "haz_tornadoes": {
    "href": "maps/haz_tornadoes.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "Tornado risk: flat mid-latitude interiors where warm, humid summers meet dry air from mountains or drylands to the west.",
    "legendImg": "maps/haz_tornadoes-legend.webp"
  },
  "haz_cyclones": {
    "href": "maps/haz_cyclones.webp",
    "x": 0,
    "y": 0,
    "width": 1917.7,
    "height": 958.84998,
    "caption": "Hurricane / typhoon risk: storms form over warm tropical seas, drift west with the trade winds, then curve poleward. Lines show sample storm tracks.",
    "legendImg": "maps/haz_cyclones-legend.webp"
  }
};

/*
 * ICON OVERLAYS
 * -------------
 * Resource maps drawn as icons only (transparent images in /maps). Each one
 * gets an on/off button above the map and is shown over whichever map is
 * selected. Same fields as MAP_IMAGES, plus a label for the button.
 */
const OVERLAYS = [];   // no resource icon overlays for the Layout B world yet
