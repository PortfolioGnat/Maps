# Maps
___
# Foreign and Domestic Migration Dataset
Below you will find visualizations based on international and national immigration into and within the United States on a state-to-state basis.










# **Visualization 1: Static Map of Foreign Immigration 2024**
![Visualization 1](/foreign_static_map.png)

# Research:
![slide3](/slide3.png)

![slide4](/slide4.png)

![slide5](/slide5.png)
- Together, these ten countries accounted for approximately 55% of the U.S. immigrant population.
- **Key finding:** Immigration to the United States reflects significant populations from both Latin America and Asia.
- Continuing from the previous slide, this table highlights additional countries that contribute to the foreign-born population in the United States.
- Several countries, including El Salvador, Vietnam, Guatemala, and the Dominican Republic, each account for approximately 3% of the foreign-born population. Colombia represents approximately 2%.
- Although these percentages are smaller than those shown on the previous slide, they still represent substantial communities of people living throughout the United States.
- Together, these findings show that the immigrant population comes from a wide range of countries, particularly across Latin America and Asia. This helps illustrate the diversity of backgrounds and experiences within the United States.

![slide6](/slide6.png)
- **Key finding:** Economic opportunities were the most frequently reported major reason for immigrating. However, the survey shows that immigration decisions are influenced by several factors, including family, education, and personal safety.

![slide7](/slide7.png)
- **Overall interpretation:** International migration is influenced by a combination of personal, economic, educational, and family-related circumstances. Examining both the geographic distribution of migration and research on immigrant experiences provides a broader understanding of migration patterns in the United States.

## References:
- [Batalova, J. (2026, March 12). *Frequently requested statistics on immigrants and immigration in the United States*. Migration Policy Institute.](https://www.migrationpolicy.org/journal/spotlight/frequently-requested-statistics-immigrants-and-immigration-united-states)
- [Schumacher, S., Hamel, L., Artiga, S., Pillai, D., Kirzinger, A., Kearney, A., Presiado, M., Gonzalez-Barrera, A., & Brodie, M. (2023, September 17). *Understanding the U.S. immigrant experience: The 2023 KFF/LA Times survey of immigrants*. KFF.](https://www.kff.org/racial-equity-and-health-policy/kff-la-times-survey-of-immigrants/)
- [U.S. Census Bureau. (2026, January 21). *2024 State-to-State Migration Flows Statistics Now Available*.](https://www.census.gov/newsroom/press-releases/2026/2024-state-to-state-migration.html)

## RStudio Code for Visualization 1:

library(ggplot2)\
library(plotly)\
library(stringr)\
library(dplyr)\
library(usmap)
> This loads all of the necessary libraries so that we can work.

foreign_data <- read.csv('~/shared/State_to_State_Migration_With_Foreign_Countries.csv')
> This creates a new dataset from a JupyterLab file.

foreign_data <- foreign_data %>% filter(from_state == 'Foreign Country')
> This filters the migration data to only include foreign migration records.

foreign_data <- foreign_data %>% filter(year == 2024)
> This filters the dataset to only include information from the year 2024.

foreign_data <- foreign_data %>% rename(state=to_state)
> Renames column "state" ---> "to_state".

title_text <- paste("Migration to United States from Foreign Countries 2024")\
subtitle_text <- paste("Based on US Census ACS Survey")
> This creates title and subtitle text for the visualization.

fig1 <- plot_usmap(data = foreign_data, values = "estimate", color = "white") + scale_fill_continuous(low = "darkblue", high = "yellow", name = "Number of People", label = scales::comma) + theme(legend.position = "right", panel.background = element_blank()) + labs(title = title_text, subtitle = subtitle_text) + theme(panel.background = element_rect(fill = 'lightgrey', color = NA), plot.title = element_text(size = 20, face = "bold"), plot.subtitle = element_text(size = 14), legend.title = element_text(size = 11), legend.text = element_text(size = 10))
> This code creates a static map of the United States showing foreign migration by destination state. It uses different colors to represent the estimated number of people in each state.

fig1
> Displays the completed map created by the previous code.










___
# **Visualization 2: Animated Map of Foreign Immigration 2010-2024**
![Visualization 2](/foreign_animated_map.png)
[Click here to view the interactive animated map](foreign_animated_map.html)

# Research:
![slide10](/slide10.png)

![slide12](/slide12.png)
- **Constructive Criticism:** I believe the animated visualization improves upon the static version by adding additional information in the visual for readers who do not know rates of international travel into the United States by showing them activity throughout the years, which can be useful, on top of the extra research done in the above information.
- I also believe that the title and subtitle could have been larger for readers.

![slide13](/slide13.png)

## References:
- [U.S. Census Bureau. (n.d.). State-to-state migration flows.](https://www.census.gov/data/tables/time-series/demo/geographic-mobility/state-to-state-migration.html?utm_source=chatgpt.com)
- [Batalova, J. (2026, March 12). Frequently requested statistics on immigrants and immigration in the United States. Migration Policy Institute.](https://www.migrationpolicy.org/journal/spotlight/frequently-requested-statistics-immigrants-and-immigration-united-states)
- [Light, I. (2007, October 9). How Los Angeles deflected Mexican immigrants to the American heartland. Migration Policy Institute.](https://www.migrationpolicy.org/journal/feature/how-los-angeles-deflected-mexican-immigrants-american-heartland)
- [Monras, J. (2023, July 3). Why immigration is an urban phenomenon. Federal Reserve Bank of San Francisco.](https://www.frbsf.org/research-and-insights/publications/economic-letter/2023/07/why-immigration-is-an-urban-phenomenon/)

## RStudio Code for Visualization 2:

library(ggplot2)\
library(plotly)\
library(stringr)\
library(dplyr)\
library(usmap)
> This loads all of the necessary libraries so that we can work.

foreign_data <- read.csv('~/shared/State_to_State_Migration_With_Foreign_Countries.csv')
> This creates a new dataset from a JupyterLab file.

foreign_data <- foreign_data %>% filter(from_state == 'Foreign Country')
> This filters the migration data to only include foreign migration records.

foreign_data <- foreign_data %>% rename(state=to_state)
> Renames column "state" ---> "to_state".

title_text <- paste("Migration to United States from Foreign Countries 2010 - 2024")
subtitle_text <- paste("Based on US Census ACS Survey")
> This creates title and subtitle text for the visualization.

fig2 <- plot_ly(
  data = foreign_data,
  type = "choropleth",
  locationmode = "USA-states",
  locations = ~to_state_code,
  z = ~estimate,
  frame = ~year,
  text = ~paste(
    state,
    "<br>Number of People:",
    scales::comma(estimate)
  ),
  hoverinfo = "text",
  zmin = 0,
  zmax = 300000,
  colorbar = list(
    title = list(
      text = "Number of People",
      font = list(size = 11)
    ),
    tickfont = list(size = 10)
  )
) %>%
  layout(
    title = list(
      text = paste0(
        "<b>", title_text, "</b>",
        "<br><span style='font-size:14px;'>",
        subtitle_text,
        "</span>"
      ),
      font = list(size = 20),
      x = 0.5,
      xanchor = "center",
      y = 0.95,
      yanchor = "top"
    ),
    margin = list(
      t = 110,
      b = 50
    ),
    geo = list(
      scope = "usa",
      projection = list(type = "albers usa"),
      showlakes = TRUE,
      lakecolor = toRGB("white")
    )
  ) %>%
  animation_opts(
    frame = 1000,
    transition = 0,
    redraw = TRUE
  ) %>%
  animation_slider(
    currentvalue = list(
      prefix = "Year: "
    )
  )
> This code creates an animated, interactive choropleth map showing foreign migration into different U.S. states. It uses different shades to represent the estimated number of people in each state and allows viewers to compare migration patterns across different years.

fig2
> Displays the completed map created by the previous code.










___
# **Visualization 3: Animated Map of Domestic Migration During the Pandemic 2021-2023**
![Visualization 2](/pandemic_domestic_animated.png)
[Click here to view the interactive animated map](pandemic_domestic_animated.html)
- Each curved line represents people moving from one state to another.
- Line colors identify the regional destination.
- The slide changes the year.
- California, Texas, Florida, and large Northeastern states appear repeatedly in major routes.
- A large flow is not the same as a net gain: a state can receive many movers while sending more out.

# Research:
![slide16](/slide16.png)

![slide18](/slide18.png)
- 7.9M people moved between states in 2021
- 8.2M people moved between states in 2022
- 19.9% of all movers crossed state lines in 2022

![slide19](/slide19.png)

![slide20](/slide20.png)

![slide21](/slide21.png)
- These factors help explain the pattern, but the flow map alone cannot prove why any individual moved.

## References:
- [Berube, A. (2024, September 6). How the pandemic changed—and didn’t change—where Americans are moving. Brookings.](https://www.brookings.edu/articles/how-the-pandemic-changed-and-didnt-change-where-americans-are-moving/?utm_source=chatgpt.com)
- [Foster, T. B., Fiorio, L., & Ellis, M. (2024, September). Internal migration in the U.S. during the COVID-19 pandemic (CES Working Paper No. 24-50). U.S. Census Bureau.](https://www.census.gov/library/working-papers/2024/adrm/CES-WP-24-50.html?utm_source=chatgpt.com)
- [Frost, R. (2025, March 26). Five ways residential mobility has changed in the pandemic era. Harvard Joint Center for Housing Studies.](https://www.jchs.harvard.edu/blog/five-ways-residential-mobility-has-changed-pandemic-era?utm_source=chatgpt.com)
- [Ismail, M. S. (2023, November 21). Number and percentage of state-to-state movers increased between 2021 and 2022. U.S. Census Bureau.](https://www.census.gov/library/stories/2023/11/state-to-state-migration.html?utm_source=chatgpt.com)
- [Kerns-D’Amore, K., Marshall, J., & McKenzie, B. (2022, March 7). Pandemic did not disrupt decline in rate of people moving. U.S. Census Bureau.](https://www.census.gov/library/stories/2022/03/united-states-migration-continued-decline-from-2020-to-2021.html?utm_source=chatgpt.com)
- [Lavelle, M., & Kepner, E. (2022, July 7). U.S. migration patterns before and after the start of the COVID-19 pandemic. Federal Reserve Bank of Chicago.](https://www.chicagofed.org/publications/blogs/midwest-economy/2022/migration-before-and-during-pandemic?utm_source=chatgpt.com)
- [Li, W., & Su, Y. (2021, Fourth Quarter). Largest Texas metros lure big-city, coastal migrants during pandemic. Federal Reserve Bank of Dallas.](https://www.dallasfed.org/research/swe/2021/swe2104/swe2104b?utm_source=chatgpt.com)
- [U.S. Census Bureau. (n.d.). State-to-state migration flows.](https://www.census.gov/data/tables/time-series/demo/geographic-mobility/state-to-state-migration.html?utm_source=chatgpt.com)

## RStudio Code for Visualization 3:

library(ggplot2)\
library(plotly)\
library(stringr)\
library(dplyr)\
library(usmap)\
library(scales)
> This loads all of the necessary libraries so that we can work.

pandemic <- read.csv("dat2002/data/State_to_State_Migration_2020_2023.csv")
> This creates a new dataset from a JupyterLab file.

pandemic <- pandemic %>%
  filter(
    year %in% 2021:2023,
    !is.na(estimate),
    from_state != to_state
  )
> This code filters the pandemic dataset so that it only keeps the records needed for migration analysis.

state_centers <- data.frame(
  abbr = state.abb,
  lon = state.center$x,
  lat = state.center$y
)
> This code creates a small reference table containing the abbreviations and geographic coordinates for each U.S. state.

pandemic_routes <- pandemic %>%
  left_join(
    state_centers,
    by = c("from_state_code" = "abbr")
  ) %>%
  rename(
    lon_from = lon,
    lat_from = lat
  ) %>%
  left_join(
    state_centers,
    by = c("to_state_code" = "abbr")
  ) %>%
  rename(
    lon_to = lon,
    lat_to = lat
  ) %>%
  filter(
    !is.na(lon_from),
    !is.na(lat_from),
    !is.na(lon_to),
    !is.na(lat_to)
  )
> This code adds geographic coordinates for both the starting state and destination state to your migration dataset. This allows R to know where each migration route begins and ends when creating the map.

top_routes <- pandemic_routes %>%
  group_by(year) %>%
  slice_max(
    order_by = estimate,
    n = 40,
    with_ties = FALSE
  ) %>%
  ungroup() %>%
  mutate(
    route_id = paste(
      year,
      from_state_code,
      to_state_code,
      sep = "_"
    ),
    line_width = scales::rescale(
      estimate,
      to = c(1, 6)
    ),
    hover_text = paste0(
      "From: ", from_state,
      "<br>To: ", to_state,
      "<br>Estimated Migrants: ",
      scales::comma(estimate),
      "<br>Year: ", year
    )
  )
> This code identifies the 40 largest interstate migration routes for each year and prepares additional information to customize how those routes appear on the interactive map.

route_lines <- bind_rows(
  lapply(seq_len(nrow(top_routes)), function(i) {
    route <- top_routes[i, ]
    t <- seq(0, 1, length.out = 25)
    dx <- route$lon_to - route$lon_from
    dy <- route$lat_to - route$lat_from
    curve_offset <- 0.12
    
    data.frame(
      year = route$year,
      route_id = route$route_id,
      to_state_region = route$to_state_region,
      line_width = route$line_width,
      lon = route$lon_from +
        t * dx +
        curve_offset * dy * sin(pi * t),
      lat = route$lat_from +
        t * dy -
        curve_offset * dx * sin(pi * t),
      hover_text = route$hover_text
    )
  })
)
> This code creates the curved lines that represent migration routes on the animated map. It takes the top migration routes and generates multiple coordinate points along each route so the lines appear curved instead of straight.

fig3 <- plot_ly(
  data = route_lines,
  type = "scattergeo",
  mode = "lines",
  lon = ~lon,
  lat = ~lat,
  split = ~route_id,
  frame = ~year,
  color = ~to_state_region,
  colors = c(
    "Northeast" = "#56B4E9",
    "Midwest" = "#E69F00",
    "South" = "#009E73",
    "West" = "#CC79A7"
  ),
  text = ~hover_text,
  hoverinfo = "text",
  opacity = 1
) %>%
  layout(
    title = list(
      text = paste0(
        "<b>Top 40 State-to-State Pandemic Migration Flows</b>",
        "<br><span style='font-size:14px;'>",
        "Interstate migration across the United States during the pandemic, 2021–2023",
        "</span>"
      ),
      font = list(
        size = 20,
        color = "white"
      ),
      x = 0.5,
      xanchor = "center",
      y = 0.95,
      yanchor = "top"
    ),
    margin = list(
      t = 110,
      b = 50
    ),
    geo = list(
      scope = "usa",
      projection = list(type = "albers usa"),
      showland = TRUE,
      landcolor = "#263746",
      showlakes = TRUE,
      lakecolor = "#101820",
      bgcolor = "#101820",
      subunitcolor = "#AAB7C4",
      showcoastlines = TRUE,
      coastlinecolor = "#AAB7C4"
    ),
    paper_bgcolor = "#101820",
    plot_bgcolor = "#101820",
    font = list(color = "white")
  ) %>%
  animation_opts(
    frame = 1000,
    transition = 0,
    redraw = TRUE
  ) %>%
  animation_slider(
    currentvalue = list(prefix = "Year: ")
  )
  > This code creates the animated, interactive migration map using the curved routes you generated in the previous step. It displays the top 40 interstate migration routes for each year from 2021–2023, with colors representing the destination regions.

fig3 <- plotly_build(fig3)
> This line converts the Plotly visualization into a fully built Plotly object, allowing for access to and modification of its individual components.

for (i in seq_along(fig3$x$data)) {
  route_id <- fig3$x$data[[i]]$name
  route_width <- top_routes %>%
    filter(route_id == !!route_id) %>%
    pull(line_width)
  
  if (length(route_width) > 0) {
    fig3$x$data[[i]]$line$width <- route_width[1]
  }
}
> This code adjusts the thickness of each migration route on the map based on the estimated number of migrants. It goes through the individual routes and applies the line widths calculated earlier in top_routes.

fig3
> Displays the completed map created by the previous code.









___
# **Visualization 4: Animated Map of Foreign Migration During the Pandemic 2021-2023**
![Visualization 2](/pandemic_foreign_animated.png)
[Click here to view the interactive animated map](pandemic_domestic_animated.html)
- The map highlights destination states; California, Texas, and Florida have especially large circles.
- The year slider compares the years from 2021-2023.
- The data is based on the ACS question about where a person lived one year earlier.
- This is not a map of everyone who is foreign-born, nor does it identify each person's reason for moving.

# Research:
![slide25](/slide25.png)

![slide27](/slide27.png)
- What the map counts: People living in a U.S. state who reported living in a foreign country one year earlier. This can include foreign-born newcomers and U.S. citizens abroad.
- What it does not show: It does not show a person’s citizenship, legal status, country of birth, reason for moving, or whether they stayed permanently.

![slide28](/slide28.png)
- A consular closure refers to the temporary or permanent shutdown of a diplomatic mission visa-issuing and consular services, often due to holidays, training, policy changes, or strategic decisions.
- The 2021-2023 map shouldn’t be described as a simple pandemic-era surge.
- It captures a period of restrictions easing and migration recovering from the international lockdowns.

![slide29](/slide29.png)

![slide30](/slide30.png)
- In 2022: California had 10.4 million foreign-born residents; Texas had 5.2 million foreign-born residents; and Florida had 4.8 million foreign-born residents.

## References:
- [U.S. Census Bureau. (n.d.). State-to-state migration flows.](https://www.census.gov/data/tables/time-series/demo/geographic-mobility/state-to-state-migration.html?utm_source=chatgpt.com)
- [U.S. Census Bureau. (2021, December 21). New population estimates show COVID-19 pandemic significantly disrupted migration across borders.](https://www.census.gov/library/stories/2021/12/net-international-migration-at-lowest-levels-in-decades.html?utm_source=chatgpt.com)
- [U.S. Census Bureau. (2022, December 15). Net migration between the United States and abroad in 2022 reaches highest level since 2017.](https://www.census.gov/library/stories/2022/12/net-international-migration-returns-to-pre-pandemic-levels.html?utm_source=chatgpt.com)
- [U.S. Census Bureau. (2024, December 19). Census Bureau improves methodology to better estimate increase in net international migration.](https://www.census.gov/newsroom/blogs/random-samplings/2024/12/international-migration-population-estimates.html?utm_source=chatgpt.com)
- [U.S. Census Bureau. (2024, April 9). How immigrants have dispersed throughout the country.](https://www.census.gov/library/stories/2024/04/where-do-immigrants-live.html?utm_source=chatgpt.com)
- [U.S. Census Bureau. (2024). The foreign-born population in the United States: 2022 (American Community Survey Reports, ACSBR-019).](https://www2.census.gov/library/publications/2024/demo/acsbr-019.pdf?utm_source=chatgpt.com)
- [Migration Policy Institute. (2025). Frequently requested statistics on immigrants and immigration in the United States.](https://www.migrationpolicy.org/journal/spotlight/frequently-requested-statistics-immigrants-and-immigration-united-states-2025?utm_source=chatgpt.com)
- [Monras, J. (2023, July 3). Why immigration is an urban phenomenon. Federal Reserve Bank of San Francisco.](https://www.frbsf.org/research-and-insights/publications/economic-letter/2023/07/why-immigration-is-an-urban-phenomenon/?utm_source=chatgpt.com)
- [National Academies of Sciences, Engineering, and Medicine. (2017). The economic and fiscal consequences of immigration. The National Academies Press.](https://www.nationalacademies.org/read/23550/chapter/5?utm_source=chatgpt.com)

## RStudio Code for Visualization 4:

library(ggplot2)\
library(plotly)\
library(stringr)\
library(dplyr)\
library(usmap)\
library(scales)
> This loads all of the necessary libraries so that we can work.

pandemic <- read.csv("dat2002/data/Foreign_Migration_Into_US_2020_2023.csv")
> This creates a new dataset from a JupyterLab file.

pandemic <- pandemic %>%
  filter(
    year %in% 2021:2023,
    !is.na(estimated_migrants),
    destination_code %in% state.abb
  )
> This code filters the foreign migration dataset to keep only valid migration estimates from 2021 through 2023 for the 50 U.S. states.

state_centers <- data.frame(
  abbr = state.abb,
  lon = state.center$x,
  lat = state.center$y
)
> This code creates a reference table containing the abbreviations and approximate geographic coordinates for all 50 U.S. states. These coordinates will later help R position migration destinations on the interactive map.

state_centers <- state_centers %>%
  mutate(
    lon = ifelse(abbr == "HI", -157.5, lon),
    lat = ifelse(abbr == "HI", 20.9, lat)
  )
> This code manually adjusts Hawaii's geographic coordinates in your state reference table so that it appears in a more appropriate location on the interactive map.

pandemic_points <- pandemic %>%
  left_join(
    state_centers,
    by = c("destination_code" = "abbr")
  ) %>%
  filter(
    !is.na(lon),
    !is.na(lat)
  ) %>%
  mutate(
    marker_size = scales::rescale(
      estimated_migrants,
      to = c(8, 40)
    ),
    hover_text = paste0(
      "Destination: ", destination,
      "<br>Origin: ", origin,
      "<br>Estimated Migrants: ",
      scales::comma(estimated_migrants),
      "<br>Year: ", year
    )
  )
> This code combines the foreign migration data with the geographic coordinates of each destination state and prepares the information needed to display migration points on the interactive map.

fig4 <- plot_ly(
  data = pandemic_points,
  type = "scattergeo",
  mode = "markers",
  lon = ~lon,
  lat = ~lat,
  frame = ~year,
  size = ~marker_size,
  text = ~hover_text,
  hoverinfo = "text",
  marker = list(
    color = "#56B4E9",
    opacity = 1,
    sizemode = "diameter",
    line = list(
      color = "#FFFFFF",
      width = 1.5
    )
  )
) %>%
  layout(
    title = list(
      text = paste0(
        "<b>Foreign Migration Into the United States</b>",
        "<br><span style='font-size:14px;'>",
        "Estimated foreign migration by destination state, 2021–2023",
        "</span>"
      ),
      font = list(
        size = 20,
        color = "#FFFFFF"
      ),
      x = 0.5,
      xanchor = "center",
      y = 0.95,
      yanchor = "top"
    ),
    margin = list(
      t = 110,
      b = 50
    ),
    geo = list(
      scope = "usa",
      projection = list(type = "albers usa"),
      showland = TRUE,
      landcolor = "#263746",
      showlakes = TRUE,
      lakecolor = "#101820",
      bgcolor = "#101820",
      subunitcolor = "#AAB7C4",
      showcoastlines = TRUE,
      coastlinecolor = "#AAB7C4"
    ),
    paper_bgcolor = "#101820",
    plot_bgcolor = "#101820",
    font = list(color = "#FFFFFF")
  ) %>%
  animation_opts(
    frame = 1000,
    transition = 0,
    redraw = TRUE
  ) %>%
  animation_slider(
    currentvalue = list(
      prefix = "Year: ",
      font = list(color = "#FFFFFF")
    )
  )
> This code creates an animated, interactive map showing foreign migration into the United States by destination state. It uses circles (markers) to represent migration estimates, with larger circles indicating higher estimates. The map also includes a year slider so viewers can compare migration patterns from 2021–2023.

fig4
> Displays the completed map created by the previous code.










# Directory:

### [Go Back Home](https://portfoliognat.github.io/Home/)
___
# Dataset Projects:

[MPG (Miles Per Gallon) Dataset](https://portfoliognat.github.io/MPG/)\
[Gini Coefficient Dataset](https://portfoliognat.github.io/Gini/)
