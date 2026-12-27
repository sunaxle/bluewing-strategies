<!DOCTYPE qgis PUBLIC 'http://mrcc.com/qgis.dtd' 'SYSTEM'>
<qgis version="3.34.0-Prizren" styleCategories="Symbology|Labeling|Fields">
  <renderer-v2 attr="building_status_2026" type="categorizedSymbol" symbollevels="0" enableorderby="0" forceraster="0" referencescale="-1">
    <categories>
      <category value="Standing - Active Venue" symbol="0" label="Standing - Active Venue" render="true"/>
      <category value="Standing - Restored / Repurposed" symbol="1" label="Standing - Restored / Repurposed" render="true"/>
      <category value="Demolished / Lost" symbol="2" label="Demolished / Lost" render="true"/>
      <category value="Needs Aerial / Field Verification" symbol="3" label="Needs Aerial / Field Verification" render="true"/>
      <category value="" symbol="4" label="Unclassified / Newly Imported" render="true"/>
    </categories>
    <symbols>
      <symbol name="0" type="marker" alpha="1" clip_to_extent="1" force_rhr="0">
        <layer class="SimpleMarker" enabled="1" locked="0" pass="0">
          <Option type="Map">
            <Option name="color" type="QString" value="217,155,38,255"/>
            <Option name="name" type="QString" value="circle"/>
            <Option name="outline_color" type="QString" value="22,19,17,255"/>
            <Option name="outline_width" type="QString" value="0.55"/>
            <Option name="size" type="QString" value="4.2"/>
            <Option name="size_unit" type="QString" value="MM"/>
          </Option>
        </layer>
      </symbol>
      <symbol name="1" type="marker" alpha="1" clip_to_extent="1" force_rhr="0">
        <layer class="SimpleMarker" enabled="1" locked="0" pass="0">
          <Option type="Map">
            <Option name="color" type="QString" value="30,122,95,255"/>
            <Option name="name" type="QString" value="diamond"/>
            <Option name="outline_color" type="QString" value="246,241,231,255"/>
            <Option name="outline_width" type="QString" value="0.45"/>
            <Option name="size" type="QString" value="3.8"/>
            <Option name="size_unit" type="QString" value="MM"/>
          </Option>
        </layer>
      </symbol>
      <symbol name="2" type="marker" alpha="1" clip_to_extent="1" force_rhr="0">
        <layer class="SimpleMarker" enabled="1" locked="0" pass="0">
          <Option type="Map">
            <Option name="color" type="QString" value="184,50,39,255"/>
            <Option name="name" type="QString" value="cross2"/>
            <Option name="outline_color" type="QString" value="184,50,39,255"/>
            <Option name="outline_width" type="QString" value="0.8"/>
            <Option name="size" type="QString" value="3.4"/>
            <Option name="size_unit" type="QString" value="MM"/>
          </Option>
        </layer>
      </symbol>
      <symbol name="3" type="marker" alpha="1" clip_to_extent="1" force_rhr="0">
        <layer class="SimpleMarker" enabled="1" locked="0" pass="0">
          <Option type="Map">
            <Option name="color" type="QString" value="125,110,93,255"/>
            <Option name="name" type="QString" value="square"/>
            <Option name="outline_color" type="QString" value="246,241,231,255"/>
            <Option name="outline_width" type="QString" value="0.4"/>
            <Option name="size" type="QString" value="3.2"/>
            <Option name="size_unit" type="QString" value="MM"/>
          </Option>
        </layer>
      </symbol>
      <symbol name="4" type="marker" alpha="1" clip_to_extent="1" force_rhr="0">
        <layer class="SimpleMarker" enabled="1" locked="0" pass="0">
          <Option type="Map">
            <Option name="color" type="QString" value="62,138,163,255"/>
            <Option name="name" type="QString" value="circle"/>
            <Option name="outline_color" type="QString" value="246,241,231,255"/>
            <Option name="outline_width" type="QString" value="0.4"/>
            <Option name="size" type="QString" value="3.2"/>
            <Option name="size_unit" type="QString" value="MM"/>
          </Option>
        </layer>
      </symbol>
    </symbols>
  </renderer-v2>
  <labeling type="simple">
    <settings calloutType="simple">
      <text-style fieldName="theater_name" fontFamily="Georgia" fontSize="9" fontWeight="600" textColor="22,19,17,255" namedStyle="Bold">
        <text-buffer bufferDraw="1" bufferSize="0.8" bufferColor="246,241,231,225"/>
      </text-style>
      <placement dist="1.8" placement="0"/>
      <rendering scaleVisibility="1" scaleMin="1" scaleMax="250000"/>
    </settings>
  </labeling>
  <mapTip expression="[% &quot;theater_name&quot; || ' (' || coalesce(&quot;year_opened&quot;, '?') || ') — ' || &quot;city&quot; || ', ' || &quot;state&quot; %]"/>
</qgis>
