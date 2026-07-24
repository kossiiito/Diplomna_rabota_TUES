/*
package com.example.road_app_dip

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.fragment.app.Fragment
import androidx.lifecycle.ViewModel
import androidx.lifecycle.lifecycleScope
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.example.road_app_dip.adapters.PostAdapter
import com.example.road_app_dip.models.Post
import com.example.road_app_dip.network.ApiInterface
import com.example.road_app_dip.network.ApiService
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

class FeedViewModel : ViewModel() {
    private val api: ApiInterface = ApiService.create()

    private val _posts = MutableStateFlow<List<Post>>(emptyList())
    val posts: StateFlow<List<Post>> = _posts

    private val _errorMessage = MutableStateFlow<String?>(null)
    val errorMessage: StateFlow<String?> = _errorMessage

     fun loadFeed() {
        lifecycleScope.launch {
            try {
                val response = api.getFeed()
                if (response.isSuccessful) {
                    val posts = response.body() ?: emptyList()
                    recyclerView.adapter = PostAdapter(posts)
                } else {
                    showError("Error: ${response.code()} - ${response.message()}")
                }
            } catch (e: Exception) {
                showError("Error: ${e.message}")
            }
        }
    }

    private fun showError(message: String) {
        Toast.makeText(context, message, Toast.LENGTH_LONG).show()
    }
}
*/
package com.example.road_app_dip.viewmodel

import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.road_app_dip.models.Post
import com.example.road_app_dip.network.ApiInterface
import com.example.road_app_dip.network.ApiService
import kotlinx.coroutines.launch

class FeedViewModel : ViewModel() {

    private val api: ApiInterface = ApiService.create()

    private val _posts = MutableLiveData<List<Post>>()
    val posts: LiveData<List<Post>> = _posts

    private val _error = MutableLiveData<String?>()
    val error: LiveData<String?> = _error

    fun loadFeed() {
        viewModelScope.launch {
            try {
                val response = api.getFeed()
                if (response.isSuccessful) {
                    val result = response.body()?.posts ?: emptyList()
                    _posts.value = result
                } else {
                    _error.value = "Грешка: ${response.code()} - ${response.message()}"
                }
            } catch (e: Exception) {
                _error.value = "Грешка: ${e.message}"
            }
        }
    }
}
