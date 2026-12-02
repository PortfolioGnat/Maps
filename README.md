# Maps
___
# Foreign and Domestic Migration Dataset
Below you will find visualizations based on international and national immigration into and within the United States on a state-to-state basis.

# **Visualization 1: Static Map of Foreign Immigration**
![Visualization 1](/foreign_static_map.png)
___
# Research:
![slide3](/slide3.png)

![slide4](/slide4.png)

![slide5](/slide5.png)\
Together, these ten countries accounted for approximately 55% of the U.S. immigrant population.
Key finding:\
Immigration to the United States reflects significant populations from both Latin America and Asia.

![slide6](/slide6.png)\
Key finding:\
Economic opportunities were the most frequently reported major reason for immigrating. However, the survey shows that immigration decisions are influenced by several factors, including family, education, and personal safety.

![slide7](/slide7.png)\
Overall interpretation:\
International migration is influenced by a combination of personal, economic, educational, and family-related circumstances. Examining both the geographic distribution of migration and research on immigrant experiences provides a broader understanding of migration patterns in the United States.
___
## References:
- [Batalova, J. (2026, March 12). *Frequently requested statistics on immigrants and immigration in the United States*. Migration Policy Institute.](https://www.migrationpolicy.org/journal/spotlight/frequently-requested-statistics-immigrants-and-immigration-united-states)
- [Schumacher, S., Hamel, L., Artiga, S., Pillai, D., Kirzinger, A., Kearney, A., Presiado, M., Gonzalez-Barrera, A., & Brodie, M. (2023, September 17). *Understanding the U.S. immigrant experience: The 2023 KFF/LA Times survey of immigrants*. KFF.](https://www.kff.org/racial-equity-and-health-policy/kff-la-times-survey-of-immigrants/)
- [U.S. Census Bureau. (2026, January 21). *2024 State-to-State Migration Flows Statistics Now Available*.](https://www.census.gov/newsroom/press-releases/2026/2024-state-to-state-migration.html)
___
## RStudio Code for Visualization 1:

library(ggplot2)\
library(plotly)\
library(stringr)\
library(dplyr)\
library(usmap)
> This loads all of the necessary libraries so that we can work.

foreign_data <- read.csv('~/shared/State_to_State_Migration_With_Foreign_Countries.csv')
> This creates a new dataset from a shared file.

foreign_data <- foreign_data %>% filter(from_state == 'Foreign Country')
> This filters the migration data to only include foreign migration records.

foreign_data <- foreign_data %>% filter(year == 2024)
> This filters the dataset to only include the year 2024.

foreign_data <- foreign_data %>% rename(state=to_state)
> Renames column state ---> to_state.

title_text <- paste("Migration to United States from Foreign Countries 2024")\
subtitle_text <- paste("Based on US Census ACS Survey")
> This creates title and subtitle text.

fig1 <- plot_usmap(data = foreign_data, values = "estimate", color = "white") + scale_fill_continuous(low = "darkblue", high = "yellow", name = "Number of People", label = scales::comma) + theme(legend.position = "right", panel.background = element_blank()) + labs(title = title_text, subtitle = subtitle_text) + theme(panel.background = element_rect(fill = 'lightgrey', color = NA), plot.title = element_text(size = 20, face = "bold"), plot.subtitle = element_text(size = 14), legend.title = element_text(size = 11), legend.text = element_text(size = 10))
> This defines what type of visualization is being created;\
> Changes the colors of several elements of the visualization,\
> Changes the boldness and size of the font of the title and subtitle.

fig1
> Displays the information that we defined in the previous lines of code as a visualization.

___
# **Visualization 2: Animated Map of Foreign Immigration**
![Visualization 2](/foreign_animated_map.png)
[Click here to view the interactive animated map](migration_animated_map.html)
___
# Research:
![slide3](/slide3.png)

![slide4](/slide4.png)

![slide5](/slide5.png)\
Together, these ten countries accounted for approximately 55% of the U.S. immigrant population.
Key finding:\
Immigration to the United States reflects significant populations from both Latin America and Asia.

![slide6](/slide6.png)\
Key finding:\
Economic opportunities were the most frequently reported major reason for immigrating. However, the survey shows that immigration decisions are influenced by several factors, including family, education, and personal safety.

![slide7](/slide7.png)\
Overall interpretation:\
International migration is influenced by a combination of personal, economic, educational, and family-related circumstances. Examining both the geographic distribution of migration and research on immigrant experiences provides a broader understanding of migration patterns in the United States.
___
## References:
- [Batalova, J. (2026, March 12). *Frequently requested statistics on immigrants and immigration in the United States*. Migration Policy Institute.](https://www.migrationpolicy.org/journal/spotlight/frequently-requested-statistics-immigrants-and-immigration-united-states)
- [Schumacher, S., Hamel, L., Artiga, S., Pillai, D., Kirzinger, A., Kearney, A., Presiado, M., Gonzalez-Barrera, A., & Brodie, M. (2023, September 17). *Understanding the U.S. immigrant experience: The 2023 KFF/LA Times survey of immigrants*. KFF.](https://www.kff.org/racial-equity-and-health-policy/kff-la-times-survey-of-immigrants/)
- [U.S. Census Bureau. (2026, January 21). *2024 State-to-State Migration Flows Statistics Now Available*.](https://www.census.gov/newsroom/press-releases/2026/2024-state-to-state-migration.html)
___
## RStudio Code for Visualization 2:

library(ggplot2)\
library(plotly)\
library(stringr)\
library(dplyr)\
library(usmap)
> This loads all of the necessary libraries so that we can work.

foreign_data <- read.csv('~/shared/State_to_State_Migration_With_Foreign_Countries.csv')
> This creates a new dataset from a shared file.

foreign_data <- foreign_data %>% filter(from_state == 'Foreign Country')
> This filters the migration data to only include foreign migration records.

foreign_data <- foreign_data %>% filter(year == 2024)
> This filters the dataset to only include the year 2024.

foreign_data <- foreign_data %>% rename(state=to_state)
> Renames column state ---> to_state.

title_text <- paste("Migration to United States from Foreign Countries 2010 - 2024")
subtitle_text <- paste("Based on US Census ACS Survey")
> This creates title and subtitle text.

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
> This defines what type of visualization is being created;\
> Changes the colors of several elements of the visualization based on numerical values,\
> Defines the text that appears when hovering above different parts of the map,\
> Sets the color scale,\
> Changes the boldness, placement, and size of the font of the title and subtitle.

fig2
> Displays the information that we defined in the previous lines of code as a visualization.

___
# **Visualization 4: Animated Map of the Pandemic**
![Visualization 2](/pandemic_domestic_animated.png)
[Click here to view the interactive animated map](pandemic_domestic_animated.html)
___
# Research:
![slide3](/slide3.png)

![slide4](/slide4.png)

![slide5](/slide5.png)\
Together, these ten countries accounted for approximately 55% of the U.S. immigrant population.
Key finding:\
Immigration to the United States reflects significant populations from both Latin America and Asia.

![slide6](/slide6.png)\
Key finding:\
Economic opportunities were the most frequently reported major reason for immigrating. However, the survey shows that immigration decisions are influenced by several factors, including family, education, and personal safety.

![slide7](/slide7.png)\
Overall interpretation:\
International migration is influenced by a combination of personal, economic, educational, and family-related circumstances. Examining both the geographic distribution of migration and research on immigrant experiences provides a broader understanding of migration patterns in the United States.
___
## References:
- [Batalova, J. (2026, March 12). *Frequently requested statistics on immigrants and immigration in the United States*. Migration Policy Institute.](https://www.migrationpolicy.org/journal/spotlight/frequently-requested-statistics-immigrants-and-immigration-united-states)
- [Schumacher, S., Hamel, L., Artiga, S., Pillai, D., Kirzinger, A., Kearney, A., Presiado, M., Gonzalez-Barrera, A., & Brodie, M. (2023, September 17). *Understanding the U.S. immigrant experience: The 2023 KFF/LA Times survey of immigrants*. KFF.](https://www.kff.org/racial-equity-and-health-policy/kff-la-times-survey-of-immigrants/)
- [U.S. Census Bureau. (2026, January 21). *2024 State-to-State Migration Flows Statistics Now Available*.](https://www.census.gov/newsroom/press-releases/2026/2024-state-to-state-migration.html)
___
## RStudio Code for Visualization 4:

library(ggplot2)\
library(plotly)\
library(stringr)\
library(dplyr)\
library(usmap)\
library(scales)\
> This loads all of the necessary libraries so that we can work.

pandemic <- read.csv("dat2002/data/State_to_State_Migration_2020_2023.csv")
> This creates a new dataset from a created CSV file.

pandemic <- pandemic %>%
  filter(
    year %in% 2021:2023,
    !is.na(estimate),
    from_state != to_state
  )
> This filters the pandemic data to only include domestic migration records from 2021-2023.

state_centers <- data.frame(
  abbr = state.abb,
  lon = state.center$x,
  lat = state.center$y
)
> This creates a new data frame (state_centers) containing the approximate geographic coordinates for each U.S. state.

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
> This code adds geographic coordinates for both the origin and destination states of the pandemic dataset.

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
> This identifies the top 40 interstate migration routes for each year and prepares additional information for the map.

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

> This code creates the curved lines that represent migration routes on the map.

fig4 <- plot_ly(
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
        "<b>Top 40 State-to-State Migration Flows</b>",
        "<br><span style='font-size:14px;'>",
        "Interstate migration across the United States, 2021–2023",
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
> This code creates the interactive map.

fig4 <- plotly_build(fig4)
> Converts the plotly visualization into its fully built internal structure for editing individual map elements.

for (i in seq_along(fig4$x$data)) {
  route_id <- fig4$x$data[[i]]$name
  route_width <- top_routes %>%
    filter(route_id == !!route_id) %>%
    pull(line_width)
  
  if (length(route_width) > 0) {
    fig4$x$data[[i]]$line$width <- route_width[1]
  }
}
> This adjusts the thickness of each migration route on the map based on its estimated number of migrants.

fig4
> Displays the information that we defined in the previous lines of code as a visualization.

# Directory:

### [Go Back Home](https://portfoliognat.github.io/Home/)
___
# Dataset Projects:

[MPG (Miles Per Gallon) Dataset](https://portfoliognat.github.io/MPG/)\
[Gini Coefficient Dataset](https://portfoliognat.github.io/Gini/)
