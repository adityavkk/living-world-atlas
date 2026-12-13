<img src="assets/icon.svg" width="64" height="64" alt="">

# living-world-atlas

## Explore a landmark in 3D

Choose **Satellite** from the craft menu and keep zooming in over a landmark. For example, scroll in over Paris or spread two fingers over it to descend to the Eiffel Tower. With a keyboard, centre the place and press **+**. Zoom out to return to the same globe view.

Turn on **Places** if you want names and markers. Select a numbered group to see the landmarks there. Where several scenes share a pin, choose one in the country journal before zooming in.

You can also choose **Search**, type a landmark name and select **Visit** mid-voyage. Your craft stays where you left it, and a visit earns no travel stamp.

The globe and country journal share the same controls. From the journal, choose **Caravel**, **Balloon** or **Seaplane** to travel in that country. Choose **Satellite** to close the journal and keep your view.

Open **Menu** for the Logbook, Voyages, lighting, map fog, audio and touch helm. Tap outside the panel or press Escape to close it.

**Inspect model** opens a turntable in the journal. **Story map** and **Miniature** offer another way to browse the country. A **Visit** button on a story card takes you to that landmark and brings you back to the same card when you leave.

| Action | Mouse or touch | Keyboard |
| --- | --- | --- |
| Orbit and tilt | Drag with one finger or the left mouse button | Arrow keys |
| Pan | Drag with two fingers, Shift-drag or choose **Pan** | Shift + arrow keys |
| Zoom | Scroll, pinch or double-tap a detail | + and − |
| Frame the landmark again | Select the house icon | Home |
| Switch to the scenic viewpoint and back, where available | Select the camera icon | V |
| Find another place | Select **Search** | / then type a name and press Enter |
| Hide or restore controls | Tap the scene on a touchscreen | H |
| Return to where you started | Zoom out or select the back arrow | G or Escape |

Pinch a page of search results to enlarge the text. Pinch the scene itself to move the camera closer.

During a visit, **Search** lists the 12 closest landmarks across borders. In Paris, New York Harbor, Porto and Agra, three local sights appear first, above the regional suggestions. Choose **View** to move the camera there. Use **Return to landmark** or press **Home** to go back. You can also search for a sight like Brooklyn Bridge directly from the globe. At a local sight, use the arrows to tour the city. At the main landmark they step through the country.

**Layers** holds the satellite map options. During a visit, use the sliders button for camera views, reset, compass and zoom. Press and hold an icon to see its name. Drag or tap the information panel's handle to fold it away.

The globe uses NASA imagery and the atlas coordinates for all 988 landmarks. As you zoom in, four nearby tiles from [NASA’s August Blue Marble composite](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/) add terrain detail. A matching set of [Natural Earth urban areas and roads](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/) and [rivers](https://www.naturalearthdata.com/downloads/10m-physical-vectors/) traces the shape of cities at regional zoom. The public-domain 1:10m data is generalised for illustration. Both sets of 128 tiles are available offline after the initial download. The optional `scripts/prepare-regional-chart.js` regenerates the chart. The [approach maps for Paris, Porto, New York, Agra and Hạ Long Bay](https://www.openstreetmap.org/copyright) use © OpenStreetMap contributors, ODbL 1.0, via [OpenFreeMap](https://openfreemap.org/) and [© OpenMapTiles](https://openmaptiles.org/). Run `scripts/prepare-arrival-maps.js` to regenerate them, then `scripts/prepare-harbour-blocks.js` to rebuild the outer neighbourhoods of Porto and New York from the same survey tiles.

Close-up views use illustrated terrain, buildings and vegetation. Some city scenes use mapped streets and simplify distances to show related sites together. Open the information panel for details and credits.

Created in [T3 Code](https://t3.codes).
