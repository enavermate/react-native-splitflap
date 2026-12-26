package com.splitflap

import android.view.View
import com.facebook.react.bridge.ColorPropConverter
import com.facebook.react.bridge.ReadableType
import com.facebook.react.uimanager.BackgroundStyleApplicator
import com.facebook.react.uimanager.LengthPercentage
import com.facebook.react.uimanager.ReactStylesDiffMap
import com.facebook.react.uimanager.style.BorderRadiusProp
import com.facebook.react.uimanager.style.BorderStyle
import com.facebook.react.uimanager.style.LogicalEdge

/**
 * The borders of `style`. On Android React Native draws them for its own components only: for any
 * other it leaves their room in the layout and drops the props.
 */
internal object SplitflapBorders {
  private val EDGES = mapOf(
    "" to LogicalEdge.ALL,
    "Left" to LogicalEdge.LEFT,
    "Right" to LogicalEdge.RIGHT,
    "Top" to LogicalEdge.TOP,
    "Bottom" to LogicalEdge.BOTTOM,
    "Start" to LogicalEdge.START,
    "End" to LogicalEdge.END,
  )
  private val WIDTHS = EDGES.mapKeys { "border${it.key}Width" }
  private val COLORS = EDGES.mapKeys { "border${it.key}Color" }
  private val RADII = mapOf(
    "borderRadius" to BorderRadiusProp.BORDER_RADIUS,
    "borderTopLeftRadius" to BorderRadiusProp.BORDER_TOP_LEFT_RADIUS,
    "borderTopRightRadius" to BorderRadiusProp.BORDER_TOP_RIGHT_RADIUS,
    "borderBottomRightRadius" to BorderRadiusProp.BORDER_BOTTOM_RIGHT_RADIUS,
    "borderBottomLeftRadius" to BorderRadiusProp.BORDER_BOTTOM_LEFT_RADIUS,
  )

  fun update(view: View, props: ReactStylesDiffMap) {
    for ((name, edge) in WIDTHS) {
      if (props.hasKey(name)) BackgroundStyleApplicator.setBorderWidth(view, edge, props.getFloat(name, Float.NaN))
    }
    for ((name, edge) in COLORS) {
      if (props.hasKey(name)) BackgroundStyleApplicator.setBorderColor(view, edge, color(view, props, name))
    }
    for ((name, corner) in RADII) {
      if (props.hasKey(name)) BackgroundStyleApplicator.setBorderRadius(view, corner, radius(props, name))
    }
    if (props.hasKey("borderStyle")) {
      val style = props.getString("borderStyle")?.let(BorderStyle::fromString)
      BackgroundStyleApplicator.setBorderStyle(view, style)
    }
  }

  private fun color(view: View, props: ReactStylesDiffMap, name: String): Int? = when {
    props.isNull(name) -> null
    props.getDynamic(name).type == ReadableType.Map -> ColorPropConverter.getColor(props.getMap(name), view.context)
    else -> props.getInt(name, 0)
  }

  private fun radius(props: ReactStylesDiffMap, name: String): LengthPercentage? =
    if (props.isNull(name)) null else LengthPercentage.setFromDynamic(props.getDynamic(name))
}
