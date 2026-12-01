# Maps
___
# Foreign and Domestic Migration Dataset
Below you will find...

# **Visualization 1:**
![Visualization 1](/foreign_static_map.png)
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
> This defines what type of visualization is being created; this also changes the colors of several elements of the visualization, and it changes the boldness and size of the font of the title and subtitle.

fig1
> Displays the information that we defined in the previous lines of code.

# **Visualization 2:**
![Visualization 2]([/for_mig1.png](https://ds.palladur.com/user/nnunez30/files/dat2002/image_files/migration_animated_map.html?_xsrf=MnwxOjB8MTA6MTc5NjEzNDE4N3w1Ol94c3JmfDEzMjpNV1EwTTJJeE9HSTBPR1ZrTkdGalpXRm1Oamd5TmpFM01ESXpOR00yWldVNlpqVTFPV1k0WkdVME9ERTVOVEUwWVdGaE5EUTNZVGc0Wm1Zd01qWXlPV05oWW1VNE9URmpNakUzTW1NM09HVTNOemN6TWpRM056ZGpZak0xT0RJeU5nPT18Y2U4ZjI0N2ZhOGZjM2Q5NjI3ZDQ0NTQyMzBkOGZhZDYyNDkwNzE3YWI4Nzc2Zjg1ZDdmOTYxYjRlOGQzMzBkOA))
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

map_plot <- plot_usmap(data = foreign_data, values = "estimate", color = "white") + scale_fill_continuous(low = "darkblue", high = "yellow", name = "Number of People", label = scales::comma) + theme(legend.position = "right", panel.background = element_blank()) + labs(title = title_text, subtitle = subtitle_text) + theme(panel.background = element_rect(fill = 'lightgrey', color = NA), plot.title = element_text(size = 20, face = "bold"), plot.subtitle = element_text(size = 14), legend.title = element_text(size = 11), legend.text = element_text(size = 10))
> This defines what type of visualization is being created; this also changes the colors of several elements of the visualization, and it changes the boldness and size of the font of the title and subtitle.

map_plot
> Displays the information that we defined in the previous lines of code.

# Directory:

### [Go Back Home](https://portfoliognat.github.io/Home/)
___
# Dataset Projects:

[MPG (Miles Per Gallon) Dataset](https://portfoliognat.github.io/MPG/)\
[Gini Coefficient Dataset](https://portfoliognat.github.io/Gini/)
