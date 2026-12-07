# Maps
___
# Foreign and Domestic Migration Dataset
Below you will find visualizations based on international and national immigration into and within the United States on a state-to-state basis.

# **Visualization 1: Static Map of Foreign Immigration**
![Visualization 1](/foreign_static_map.png)

# Research:
![slide3](/slide3.png)

![slide4](/slide4.png)

![slide5](/slide5.png)
- Together, these ten countries accounted for approximately 55% of the U.S. immigrant population.\
- **Key finding:** Immigration to the United States reflects significant populations from both Latin America and Asia.\
- Continuing from the previous slide, this table highlights additional countries that contribute to the foreign-born population in the United States.\
- Several countries, including El Salvador, Vietnam, Guatemala, and the Dominican Republic, each account for approximately 3% of the foreign-born population. Colombia represents approximately 2%.\
- Although these percentages are smaller than those shown on the previous slide, they still represent substantial communities of people living throughout the United States.\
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
> This defines what type of visualization is being created:\
> Creates the map,\
> Customizes the color scale,\
> Customizes the legend and the background,\
> Adds the title and subtitle,\
> And customizes the appearance.

fig1
> Displays the completed map created by the previous code.

___
# **Visualization 2: Animated Map of Foreign Immigration**
![Visualization 2](/foreign_animated_map.png)
[Click here to view the interactive animated map](foreign_animated_map.html)

# Research:
![slide3](/slide3.png)

















































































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

## References:
- [Batalova, J. (2026, March 12). *Frequently requested statistics on immigrants and immigration in the United States*. Migration Policy Institute.](https://www.migrationpolicy.org/journal/spotlight/frequently-requested-statistics-immigrants-and-immigration-united-states)
- [Schumacher, S., Hamel, L., Artiga, S., Pillai, D., Kirzinger, A., Kearney, A., Presiado, M., Gonzalez-Barrera, A., & Brodie, M. (2023, September 17). *Understanding the U.S. immigrant experience: The 2023 KFF/LA Times survey of immigrants*. KFF.](https://www.kff.org/racial-equity-and-health-policy/kff-la-times-survey-of-immigrants/)
- [U.S. Census Bureau. (2026, January 21). *2024 State-to-State Migration Flows Statistics Now Available*.](https://www.census.gov/newsroom/press-releases/2026/2024-state-to-state-migration.html)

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
# **Visualization 3: Animated Map of Domestic Immigration During the Pandemic**
![Visualization 3](/pandemic_domestic_animated.png)
[Click here to view the interactive animated map](pandemic_domestic_animated.html)



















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

## References:
- [Batalova, J. (2026, March 12). *Frequently requested statistics on immigrants and immigration in the United States*. Migration Policy Institute.](https://www.migrationpolicy.org/journal/spotlight/frequently-requested-statistics-immigrants-and-immigration-united-states)
- [Schumacher, S., Hamel, L., Artiga, S., Pillai, D., Kirzinger, A., Kearney, A., Presiado, M., Gonzalez-Barrera, A., & Brodie, M. (2023, September 17). *Understanding the U.S. immigrant experience: The 2023 KFF/LA Times survey of immigrants*. KFF.](https://www.kff.org/racial-equity-and-health-policy/kff-la-times-survey-of-immigrants/)
- [U.S. Census Bureau. (2026, January 21). *2024 State-to-State Migration Flows Statistics Now Available*.](https://www.census.gov/newsroom/press-releases/2026/2024-state-to-state-migration.html)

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





























# **Visualization 4: Animated Map of Foreign Immigration During the Pandemic**
![Visualization 3](/pandemic_foreign_animated.png)
[Click here to view the interactive animated map](pandemic_foreign_animated.html)



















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

## References:
- [Batalova, J. (2026, March 12). *Frequently requested statistics on immigrants and immigration in the United States*. Migration Policy Institute.](https://www.migrationpolicy.org/journal/spotlight/frequently-requested-statistics-immigrants-and-immigration-united-states)
- [Schumacher, S., Hamel, L., Artiga, S., Pillai, D., Kirzinger, A., Kearney, A., Presiado, M., Gonzalez-Barrera, A., & Brodie, M. (2023, September 17). *Understanding the U.S. immigrant experience: The 2023 KFF/LA Times survey of immigrants*. KFF.](https://www.kff.org/racial-equity-and-health-policy/kff-la-times-survey-of-immigrants/)
- [U.S. Census Bureau. (2026, January 21). *2024 State-to-State Migration Flows Statistics Now Available*.](https://www.census.gov/newsroom/press-releases/2026/2024-state-to-state-migration.html)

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

























# Directory:

### [Go Back Home](https://portfoliognat.github.io/Home/)
___
# Dataset Projects:

[MPG (Miles Per Gallon) Dataset](https://portfoliognat.github.io/MPG/)\
[Gini Coefficient Dataset](https://portfoliognat.github.io/Gini/)
