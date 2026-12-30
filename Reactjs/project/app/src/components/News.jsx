import React, { Component } from 'react'
import Newsitems from './Newsitems'
import PropTypes from 'prop-types'
import Spinner from './Spinner'


export default class News extends Component {
  static defaultProps = {
    country: 'us',
    pageSize: 9,
    category: 'technology'
  }
  static propTypes = {
    country: PropTypes.string.isRequired,
    pageSize: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired
  }
  constructor (props) {
    super()
    console.log('iam a construcoor')
    this.state = {
      articles: [],
      loading:false,
      page: 0,
      totalResults: 0
    }
  }

  async componentDidMount () {
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=02450655af5d46cc812f451550d0c511&page=${this.state.page+1}&pageSize=${this.props.pageSize}`
    
      this.setState({
        loading:true
      })
    
    let data = await fetch(url)
    let parsedData = await data.json()
    this.setState({
      articles: parsedData.articles,
      totalResults:parsedData.totalResults,
      loading:false
    });
  }

  handleNext=async()=>{
      
      this.setState({
        loading:true
      })
    
        let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=02450655af5d46cc812f451550d0c511&page=${this.state.page+1}&pageSize=${this.props.pageSize}`
    let data = await fetch(url)
    let parsedData = await data.json()
    this.setState({
      page:this.state.page+1,
      articles: parsedData.articles,
      loading:false
    })

  }

   handlePrev=async()=>{
      
      this.setState({
        loading:true
      })
    
        let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=02450655af5d46cc812f451550d0c511&page=${this.state.page+1}&pageSize=${this.props.pageSize}`
    let data = await fetch(url)
    let parsedData = await data.json()
    this.setState({
      page:this.state.page-1,
      articles: parsedData.articles,
      loading:false
    })

  }



  render () {
    return (
      <>
        <div>News</div>

        <h1 className='text-center text-danger'>Live News</h1>
        {this.state.loading && <Spinner/>}
        <div className='container m-3'>
          <div className='row g-3'>
            {(this.state.articles || []).map(element => {
              return (
                <div className='col-12 col-md-6 col-lg-4' key={element.url}>
                  <Newsitems
                    title={element.title}
                    description={element.description}
                    url={element.urlToImage}
                    linkUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                    source={element.source?.name}
                  />
                </div>
              )
            })}
          </div>

          <div class='d-grid gap-2 d-md-flex justify-content-md-end'>
            <button class='btn btn-danger me-md-2' type='button' onClick={this.handlePrev} disabled={this.state.page<=1}>
                &laquo; Prev
            </button>
            <button class='btn btn-danger' type='button' onClick={this.handleNext} >
              Next &raquo;
            </button>
          </div>
        </div>
      </>
    )
  }
}
